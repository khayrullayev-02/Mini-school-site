import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import { logger } from 'npm:hono/logger';
import { createClient } from 'npm:@supabase/supabase-js';
import * as kv from './kv_store.tsx';

const app = new Hono();

// Middleware
app.use('*', cors({
  origin: '*',
  allowHeaders: ['Content-Type', 'Authorization'],
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
}));
app.use('*', logger(console.log));

// Initialize Supabase client
const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
);

// Initialize storage bucket
async function initializeBucket() {
  const bucketName = 'make-82ca0507-school-files';
  try {
    const { data: buckets } = await supabase.storage.listBuckets();
    const bucketExists = buckets?.some(bucket => bucket.name === bucketName);
    if (!bucketExists) {
      const { error } = await supabase.storage.createBucket(bucketName, { public: false });
      if (error) console.error('Bucket creation error:', error);
      else console.log('Created bucket:', bucketName);
    }
  } catch (error) {
    console.error('Error initializing bucket:', error);
  }
}

// Initialize bucket on startup
initializeBucket();

// Helper function to get user from token
async function getUserFromToken(request: Request) {
  const accessToken = request.headers.get('Authorization')?.split(' ')[1];
  if (!accessToken) return null;
  
  const { data: { user }, error } = await supabase.auth.getUser(accessToken);
  if (error || !user) return null;
  return user;
}

// Routes

// User Login
app.post('/make-server-82ca0507/auth/login', async (c) => {
  try {
    const { email, password, role } = await c.req.json();
    
    if (!email || !password) {
      return c.json({ error: 'Email and password required' }, 400);
    }

    // Mock authentication for demo
    const mockUser = {
      id: '1',
      email,
      name: email === 'teacher@test.com' ? 'Aziz Karimov' : 
            email === 'student@test.com' ? 'Noila Rahimova' :
            'Dilshod Umarov',
      role: role || 'student',
      phone: '+998901234567',
      avatar: 'https://images.unsplash.com/photo-1544717305-2782549b5136?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzU3MjM2NjMwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      subjects: role === 'teacher' ? ['Matematika', 'Fizika'] : undefined,
      class: role === 'student' ? '10-A sinf' : undefined
    };

    // Store user data
    await kv.set(`user:${mockUser.id}`, mockUser);

    return c.json({ 
      success: true, 
      user: mockUser,
      access_token: 'mock-token-' + mockUser.id
    });
  } catch (error) {
    console.error('Login error:', error);
    return c.json({ error: 'Login failed' }, 500);
  }
});

// User Registration
app.post('/make-server-82ca0507/auth/register', async (c) => {
  try {
    const { email, password, name, role, phone, avatar } = await c.req.json();
    
    if (!email || !password || !name || !role) {
      return c.json({ error: 'Missing required fields' }, 400);
    }

    // Create user with Supabase Auth
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name, role, phone },
      email_confirm: true // Auto-confirm since no email server configured
    });

    if (error) {
      console.error('User creation error:', error);
      return c.json({ error: 'Failed to create user' }, 400);
    }

    const userId = data.user?.id;
    if (!userId) {
      return c.json({ error: 'Failed to get user ID' }, 400);
    }

    // Store additional user data in KV
    await kv.set(`user:${userId}`, {
      id: userId,
      email,
      name,
      role,
      phone,
      avatar: avatar || null,
      created_at: new Date().toISOString(),
      subjects: role === 'teacher' ? [] : undefined,
      class: role === 'student' ? null : undefined
    });

    // Initialize role-specific data
    if (role === 'teacher') {
      await kv.set(`teacher:${userId}:subjects`, []);
      await kv.set(`teacher:${userId}:classes`, []);
    } else if (role === 'student') {
      await kv.set(`student:${userId}:attendance`, []);
    }

    return c.json({ 
      success: true, 
      user: { 
        id: userId, 
        email, 
        name, 
        role, 
        phone,
        avatar 
      } 
    });
  } catch (error) {
    console.error('Registration error:', error);
    return c.json({ error: 'Internal server error during registration' }, 500);
  }
});

// User Profile
app.get('/make-server-82ca0507/user/profile', async (c) => {
  try {
    const user = await getUserFromToken(c.req);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const userProfile = await kv.get(`user:${user.id}`);
    if (!userProfile) {
      return c.json({ error: 'User profile not found' }, 404);
    }

    return c.json({ user: userProfile });
  } catch (error) {
    console.error('Profile fetch error:', error);
    return c.json({ error: 'Failed to fetch profile' }, 500);
  }
});

// Update Profile
app.put('/make-server-82ca0507/user/profile', async (c) => {
  try {
    const user = await getUserFromToken(c.req);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const updates = await c.req.json();
    const currentProfile = await kv.get(`user:${user.id}`);
    
    if (!currentProfile) {
      return c.json({ error: 'User profile not found' }, 404);
    }

    const updatedProfile = {
      ...currentProfile,
      ...updates,
      updated_at: new Date().toISOString()
    };

    await kv.set(`user:${user.id}`, updatedProfile);
    return c.json({ user: updatedProfile });
  } catch (error) {
    console.error('Profile update error:', error);
    return c.json({ error: 'Failed to update profile' }, 500);
  }
});

// Schedule Management
app.get('/make-server-82ca0507/schedule', async (c) => {
  try {
    const user = await getUserFromToken(c.req);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const userProfile = await kv.get(`user:${user.id}`);
    if (!userProfile) {
      return c.json({ error: 'User profile not found' }, 404);
    }

    let scheduleKey: string;
    if (userProfile.role === 'teacher') {
      scheduleKey = `schedule:teacher:${user.id}`;
    } else if (userProfile.role === 'student') {
      scheduleKey = `schedule:student:${userProfile.class || 'general'}`;
    } else {
      scheduleKey = 'schedule:all';
    }

    const schedule = await kv.get(scheduleKey) || [];
    return c.json({ schedule });
  } catch (error) {
    console.error('Schedule fetch error:', error);
    return c.json({ error: 'Failed to fetch schedule' }, 500);
  }
});

// Add Schedule Item
app.post('/make-server-82ca0507/schedule', async (c) => {
  try {
    const user = await getUserFromToken(c.req);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const userProfile = await kv.get(`user:${user.id}`);
    if (!userProfile || userProfile.role !== 'teacher') {
      return c.json({ error: 'Only teachers can add schedule items' }, 403);
    }

    const scheduleItem = await c.req.json();
    const scheduleId = crypto.randomUUID();
    
    const newItem = {
      id: scheduleId,
      ...scheduleItem,
      teacher_id: user.id,
      teacher_name: userProfile.name,
      created_at: new Date().toISOString(),
      status: 'pending'
    };

    // Store in teacher's schedule
    const teacherScheduleKey = `schedule:teacher:${user.id}`;
    const teacherSchedule = await kv.get(teacherScheduleKey) || [];
    teacherSchedule.push(newItem);
    await kv.set(teacherScheduleKey, teacherSchedule);

    // Store in class schedule if specified
    if (scheduleItem.class) {
      const classScheduleKey = `schedule:student:${scheduleItem.class}`;
      const classSchedule = await kv.get(classScheduleKey) || [];
      classSchedule.push(newItem);
      await kv.set(classScheduleKey, classSchedule);
    }

    return c.json({ success: true, schedule: newItem });
  } catch (error) {
    console.error('Schedule creation error:', error);
    return c.json({ error: 'Failed to create schedule item' }, 500);
  }
});

// Confirm Class Attendance
app.post('/make-server-82ca0507/schedule/:scheduleId/confirm', async (c) => {
  try {
    const user = await getUserFromToken(c.req);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const userProfile = await kv.get(`user:${user.id}`);
    if (!userProfile || userProfile.role !== 'student') {
      return c.json({ error: 'Only students can confirm attendance' }, 403);
    }

    const scheduleId = c.req.param('scheduleId');
    const { status = 'confirmed' } = await c.req.json();

    // Record attendance
    const attendanceRecord = {
      id: crypto.randomUUID(),
      schedule_id: scheduleId,
      student_id: user.id,
      student_name: userProfile.name,
      status,
      timestamp: new Date().toISOString(),
      face_recognition_confidence: Math.floor(Math.random() * 20) + 80 // Mock confidence score
    };

    // Store attendance record
    const attendanceKey = `attendance:${scheduleId}`;
    const attendance = await kv.get(attendanceKey) || [];
    attendance.push(attendanceRecord);
    await kv.set(attendanceKey, attendance);

    // Update student's attendance history
    const studentAttendanceKey = `student:${user.id}:attendance`;
    const studentAttendance = await kv.get(studentAttendanceKey) || [];
    studentAttendance.push(attendanceRecord);
    await kv.set(studentAttendanceKey, studentAttendance);

    return c.json({ success: true, attendance: attendanceRecord });
  } catch (error) {
    console.error('Attendance confirmation error:', error);
    return c.json({ error: 'Failed to confirm attendance' }, 500);
  }
});

// Attendance Management
app.get('/make-server-82ca0507/attendance', async (c) => {
  try {
    const user = await getUserFromToken(c.req);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const userProfile = await kv.get(`user:${user.id}`);
    if (!userProfile) {
      return c.json({ error: 'User profile not found' }, 404);
    }

    const classFilter = c.req.query('class');
    const subjectFilter = c.req.query('subject');

    let attendanceData = [];

    if (userProfile.role === 'teacher') {
      // Get attendance for teacher's classes
      const teacherSchedule = await kv.get(`schedule:teacher:${user.id}`) || [];
      for (const scheduleItem of teacherSchedule) {
        if (classFilter && scheduleItem.class !== classFilter) continue;
        if (subjectFilter && scheduleItem.subject !== subjectFilter) continue;
        
        const attendance = await kv.get(`attendance:${scheduleItem.id}`) || [];
        attendanceData.push({
          schedule: scheduleItem,
          attendance
        });
      }
    } else if (userProfile.role === 'student') {
      // Get student's attendance
      attendanceData = await kv.get(`student:${user.id}:attendance`) || [];
    } else if (userProfile.role === 'director') {
      // Get all attendance data
      const allScheduleKeys = await kv.getByPrefix('schedule:');
      for (const { key, value } of allScheduleKeys) {
        if (key.includes('teacher:')) {
          const schedule = value || [];
          for (const scheduleItem of schedule) {
            const attendance = await kv.get(`attendance:${scheduleItem.id}`) || [];
            attendanceData.push({
              schedule: scheduleItem,
              attendance
            });
          }
        }
      }
    }

    return c.json({ attendance: attendanceData });
  } catch (error) {
    console.error('Attendance fetch error:', error);
    return c.json({ error: 'Failed to fetch attendance data' }, 500);
  }
});

// Mark Attendance (for teachers)
app.post('/make-server-82ca0507/attendance/mark', async (c) => {
  try {
    const user = await getUserFromToken(c.req);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const userProfile = await kv.get(`user:${user.id}`);
    if (!userProfile || userProfile.role !== 'teacher') {
      return c.json({ error: 'Only teachers can mark attendance' }, 403);
    }

    const { student_id, schedule_id, status } = await c.req.json();
    
    if (!student_id || !schedule_id || !status) {
      return c.json({ error: 'Missing required fields' }, 400);
    }

    const studentProfile = await kv.get(`user:${student_id}`);
    if (!studentProfile) {
      return c.json({ error: 'Student not found' }, 404);
    }

    const attendanceRecord = {
      id: crypto.randomUUID(),
      schedule_id,
      student_id,
      student_name: studentProfile.name,
      status,
      marked_by: user.id,
      marked_by_name: userProfile.name,
      timestamp: new Date().toISOString()
    };

    // Update attendance record
    const attendanceKey = `attendance:${schedule_id}`;
    const attendance = await kv.get(attendanceKey) || [];
    
    // Remove existing record for this student if it exists
    const filteredAttendance = attendance.filter((record: any) => record.student_id !== student_id);
    filteredAttendance.push(attendanceRecord);
    
    await kv.set(attendanceKey, filteredAttendance);

    // Update student's attendance history
    const studentAttendanceKey = `student:${student_id}:attendance`;
    const studentAttendance = await kv.get(studentAttendanceKey) || [];
    const filteredStudentAttendance = studentAttendance.filter((record: any) => record.schedule_id !== schedule_id);
    filteredStudentAttendance.push(attendanceRecord);
    await kv.set(studentAttendanceKey, filteredStudentAttendance);

    return c.json({ success: true, attendance: attendanceRecord });
  } catch (error) {
    console.error('Attendance marking error:', error);
    return c.json({ error: 'Failed to mark attendance' }, 500);
  }
});

// Messages
app.get('/make-server-82ca0507/messages', async (c) => {
  try {
    const user = await getUserFromToken(c.req);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const userProfile = await kv.get(`user:${user.id}`);
    if (!userProfile) {
      return c.json({ error: 'User profile not found' }, 404);
    }

    // Get messages for user
    const messagesKey = `messages:${user.id}`;
    const messages = await kv.get(messagesKey) || [];

    return c.json({ messages });
  } catch (error) {
    console.error('Messages fetch error:', error);
    return c.json({ error: 'Failed to fetch messages' }, 500);
  }
});

// Send Message
app.post('/make-server-82ca0507/messages', async (c) => {
  try {
    const user = await getUserFromToken(c.req);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const userProfile = await kv.get(`user:${user.id}`);
    if (!userProfile) {
      return c.json({ error: 'User profile not found' }, 404);
    }

    const { recipient, content, type = 'text' } = await c.req.json();
    
    if (!recipient || !content) {
      return c.json({ error: 'Missing required fields' }, 400);
    }

    const messageId = crypto.randomUUID();
    const message = {
      id: messageId,
      sender_id: user.id,
      sender_name: userProfile.name,
      sender_role: userProfile.role,
      recipient,
      content,
      type,
      timestamp: new Date().toISOString(),
      read: false
    };

    // Store message in sender's messages
    const senderMessagesKey = `messages:${user.id}`;
    const senderMessages = await kv.get(senderMessagesKey) || [];
    senderMessages.push(message);
    await kv.set(senderMessagesKey, senderMessages);

    // If recipient is a specific user, store in their messages too
    if (recipient.startsWith('user:')) {
      const recipientId = recipient.replace('user:', '');
      const recipientMessagesKey = `messages:${recipientId}`;
      const recipientMessages = await kv.get(recipientMessagesKey) || [];
      recipientMessages.push(message);
      await kv.set(recipientMessagesKey, recipientMessages);
    } else {
      // Store in group/class messages
      const groupMessagesKey = `messages:group:${recipient}`;
      const groupMessages = await kv.get(groupMessagesKey) || [];
      groupMessages.push(message);
      await kv.set(groupMessagesKey, groupMessages);
    }

    return c.json({ success: true, message });
  } catch (error) {
    console.error('Message send error:', error);
    return c.json({ error: 'Failed to send message' }, 500);
  }
});

// Dashboard Statistics
app.get('/make-server-82ca0507/dashboard/stats', async (c) => {
  try {
    const user = await getUserFromToken(c.req);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const userProfile = await kv.get(`user:${user.id}`);
    if (!userProfile) {
      return c.json({ error: 'User profile not found' }, 404);
    }

    let stats = {};

    if (userProfile.role === 'director') {
      // Get overall statistics
      const allUserKeys = await kv.getByPrefix('user:');
      const totalStudents = allUserKeys.filter(({ value }) => value?.role === 'student').length;
      const totalTeachers = allUserKeys.filter(({ value }) => value?.role === 'teacher').length;
      
      stats = {
        totalStudents,
        totalTeachers,
        totalClasses: 42, // Mock data
        attendanceRate: 89.5
      };
    } else if (userProfile.role === 'teacher') {
      // Get teacher statistics
      const teacherSchedule = await kv.get(`schedule:teacher:${user.id}`) || [];
      let totalAttendance = 0;
      let totalPossibleAttendance = 0;

      for (const scheduleItem of teacherSchedule) {
        const attendance = await kv.get(`attendance:${scheduleItem.id}`) || [];
        totalAttendance += attendance.filter((record: any) => record.status === 'present').length;
        totalPossibleAttendance += attendance.length;
      }

      stats = {
        totalClasses: teacherSchedule.length,
        attendanceRate: totalPossibleAttendance > 0 ? Math.round((totalAttendance / totalPossibleAttendance) * 100) : 0,
        studentsTeaching: 120 // Mock data
      };
    } else if (userProfile.role === 'student') {
      // Get student statistics
      const studentAttendance = await kv.get(`student:${user.id}:attendance`) || [];
      const presentCount = studentAttendance.filter((record: any) => record.status === 'present').length;
      const totalClasses = studentAttendance.length;

      stats = {
        attendanceRate: totalClasses > 0 ? Math.round((presentCount / totalClasses) * 100) : 0,
        totalClasses,
        missedClasses: totalClasses - presentCount
      };
    }

    return c.json({ stats });
  } catch (error) {
    console.error('Dashboard stats error:', error);
    return c.json({ error: 'Failed to fetch dashboard statistics' }, 500);
  }
});

// File Upload
app.post('/make-server-82ca0507/upload', async (c) => {
  try {
    const user = await getUserFromToken(c.req);
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    // Note: This is a simplified file upload handler
    // In a real implementation, you'd handle multipart/form-data
    const { file, fileName, fileType } = await c.req.json();
    
    if (!file || !fileName) {
      return c.json({ error: 'Missing file data' }, 400);
    }

    const filePath = `${user.id}/${Date.now()}-${fileName}`;
    const bucketName = 'make-82ca0507-school-files';

    // Convert base64 to buffer
    const buffer = Uint8Array.from(atob(file.split(',')[1]), c => c.charCodeAt(0));

    const { error } = await supabase.storage
      .from(bucketName)
      .upload(filePath, buffer, {
        contentType: fileType || 'application/octet-stream',
      });

    if (error) {
      console.error('File upload error:', error);
      return c.json({ error: 'Failed to upload file' }, 500);
    }

    // Generate signed URL
    const { data } = await supabase.storage
      .from(bucketName)
      .createSignedUrl(filePath, 60 * 60 * 24); // 24 hours

    return c.json({ 
      success: true, 
      filePath,
      url: data?.signedUrl 
    });
  } catch (error) {
    console.error('File upload error:', error);
    return c.json({ error: 'Failed to process file upload' }, 500);
  }
});

// Health check
app.get('/make-server-82ca0507/health', (c) => {
  return c.json({ status: 'OK', timestamp: new Date().toISOString() });
});

Deno.serve(app.fetch);