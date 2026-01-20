// import { PrismaClient } from '@prisma/client';
// import * as bcrypt from 'bcrypt';

// const prisma = new PrismaClient();

// async function main() {
//   console.log('Seeding database...');

//   const hashedPassword = await bcrypt.hash('Password123!', 10);

//   // Create a test instructor
//   const instructor = await prisma.user.upsert({
//     where: { email: 'instructor@example.com' },
//     update: {},
//     create: {
//       firstName: 'John',
//       lastName: 'Doe',
//       email: 'instructor@example.com',
//       password: hashedPassword,
//       role: 'INSTRUCTOR',
//       emailVerified: true,
//     },
//   });

//   console.log('✓ Created instructor:', `${instructor.firstName} ${instructor.lastName}`);

//   // Create a test student
//   const student = await prisma.user.upsert({
//     where: { email: 'student@example.com' },
//     update: {},
//     create: {
//       firstName: 'Jane',
//       lastName: 'Smith',
//       email: 'student@example.com',
//       password: hashedPassword,
//       role: 'STUDENT',
//       emailVerified: true,
//     },
//   });

//   console.log('✓ Created student:', `${student.firstName} ${student.lastName}`);

//   // Create categories (must be created before courses since categoryId is required)
//   const categoryWebDev = await prisma.category.upsert({
//     where: { slug: 'web-development' },
//     update: {},
//     create: {
//       name: 'Web Development',
//       slug: 'web-development',
//       description: 'Learn web development technologies and frameworks',
//     },
//   });

//   const categoryMobileDev = await prisma.category.upsert({
//     where: { slug: 'mobile-development' },
//     update: {},
//     create: {
//       name: 'Mobile Development',
//       slug: 'mobile-development',
//       description: 'Build native and cross-platform mobile applications',
//     },
//   });

//   const categoryDataScience = await prisma.category.upsert({
//     where: { slug: 'data-science' },
//     update: {},
//     create: {
//       name: 'Data Science',
//       slug: 'data-science',
//       description: 'Master data analysis, machine learning, and AI',
//     },
//   });

//   const categoryDevOps = await prisma.category.upsert({
//     where: { slug: 'devops' },
//     update: {},
//     create: {
//       name: 'DevOps',
//       slug: 'devops',
//       description: 'Learn CI/CD, Docker, Kubernetes, and cloud infrastructure',
//     },
//   });

//   const categoryDesign = await prisma.category.upsert({
//     where: { slug: 'design' },
//     update: {},
//     create: {
//       name: 'Design',
//       slug: 'design',
//       description: 'UI/UX design, graphic design, and design tools',
//     },
//   });

//   const categoryBusiness = await prisma.category.upsert({
//     where: { slug: 'business' },
//     update: {},
//     create: {
//       name: 'Business',
//       slug: 'business',
//       description: 'Entrepreneurship, marketing, and business skills',
//     },
//   });

//   console.log('✓ Created categories:', [
//     categoryWebDev.name,
//     categoryMobileDev.name,
//     categoryDataScience.name,
//     categoryDevOps.name,
//     categoryDesign.name,
//     categoryBusiness.name,
//   ].join(', '));

//   // Create a test course (now with required categoryId)
//   const course = await prisma.course.create({
//     data: {
//       title: 'Full Stack Web Development',
//       description: 'Learn to build modern web applications using React, Node.js, and PostgreSQL',
//       thumbnailUrl: 'https://example.com/images/web-dev-thumb.jpg',
//       introVideoUrl: 'https://example.com/videos/intro.mp4',
//       status: 'DRAFT',
//       price: 99.99,
//       instructorId: instructor.id,
//       categoryId: categoryWebDev.id, // Required field
//     },
//   });

//   console.log('✓ Created course:', course.title);

//   // Create course objectives
//   await prisma.learningObjective.createMany({
//     data: [
//       { courseId: course.id, text: 'Master React fundamentals and hooks', orderIndex: 0 },
//       { courseId: course.id, text: 'Build RESTful APIs with Node.js and Express', orderIndex: 1 },
//       { courseId: course.id, text: 'Work with PostgreSQL databases', orderIndex: 2 },
//       { courseId: course.id, text: 'Deploy full stack applications', orderIndex: 3 },
//     ],
//   });

//   console.log('✓ Created learning objectives');

//   // Create course requirements
//   await prisma.requirement.createMany({
//     data: [
//       { courseId: course.id, text: 'Basic knowledge of JavaScript', orderIndex: 0 },
//       { courseId: course.id, text: 'Familiarity with HTML and CSS', orderIndex: 1 },
//       { courseId: course.id, text: 'A computer with internet connection', orderIndex: 2 },
//     ],
//   });

//   console.log('✓ Created course requirements');

//   // Create tags
//   const tag1 = await prisma.tag.upsert({
//     where: { name: 'React' },
//     update: {},
//     create: { name: 'React' },
//   });

//   const tag2 = await prisma.tag.upsert({
//     where: { name: 'Node.js' },
//     update: {},
//     create: { name: 'Node.js' },
//   });

//   const tag3 = await prisma.tag.upsert({
//     where: { name: 'JavaScript' },
//     update: {},
//     create: { name: 'JavaScript' },
//   });

//   const tag4 = await prisma.tag.upsert({
//     where: { name: 'Full Stack' },
//     update: {},
//     create: { name: 'Full Stack' },
//   });

//   console.log('✓ Created tags');

//   // Link tags to course
//   await prisma.courseTag.createMany({
//     data: [
//       { courseId: course.id, tagId: tag1.id },
//       { courseId: course.id, tagId: tag2.id },
//       { courseId: course.id, tagId: tag3.id },
//       { courseId: course.id, tagId: tag4.id },
//     ],
//     skipDuplicates: true,
//   });

//   console.log('✓ Linked tags to course');

//   // Update course with additional details (categoryId already set during creation)
//   await prisma.course.update({
//     where: { id: course.id },
//     data: {
//       discountedPrice: 79.99,
//       level: 'INTERMEDIATE',
//       language: 'English',
//       captionsAvailable: true,
//     },
//   });

//   console.log('✓ Updated course with additional details');

//   // Create instructor profile
//   const instructorProfile = await prisma.instructorProfile.upsert({
//     where: { userId: instructor.id },
//     update: {},
//     create: {
//       userId: instructor.id,
//       headline: 'Senior Full Stack Developer & Instructor',
//       bio: '10+ years of experience in web development. Passionate about teaching and sharing knowledge.',
//       totalStudents: 5000,
//       totalCoursesCreated: 15,
//       averageRating: 4.8,
//       ratingCount: 1200,
//     },
//   });

//   console.log('✓ Created instructor profile');

//   // Create instructor skills
//   const skill1 = await prisma.skill.upsert({
//     where: { name: 'React' },
//     update: {},
//     create: { name: 'React' },
//   });

//   const skill2 = await prisma.skill.upsert({
//     where: { name: 'Node.js' },
//     update: {},
//     create: { name: 'Node.js' },
//   });

//   const skill3 = await prisma.skill.upsert({
//     where: { name: 'TypeScript' },
//     update: {},
//     create: { name: 'TypeScript' },
//   });

//   await prisma.instructorSkill.createMany({
//     data: [
//       { profileId: instructorProfile.id, skillId: skill1.id },
//       { profileId: instructorProfile.id, skillId: skill2.id },
//       { profileId: instructorProfile.id, skillId: skill3.id },
//     ],
//     skipDuplicates: true,
//   });

//   console.log('✓ Created instructor skills');

//   // Create instructor achievements
//   await prisma.achievement.createMany({
//     data: [
//       {
//         profileId: instructorProfile.id,
//         description: 'Top Rated Instructor 2023',
//         orderIndex: 0,
//       },
//       {
//         profileId: instructorProfile.id,
//         description: '50,000+ Students Taught',
//         orderIndex: 1,
//       },
//       {
//         profileId: instructorProfile.id,
//         description: 'Best Selling Course Creator',
//         orderIndex: 2,
//       },
//     ],
//   });

//   console.log('✓ Created instructor achievements');

//   // Create sections
//   const section1 = await prisma.section.create({
//     data: {
//       title: 'Introduction to Web Development',
//       orderIndex: 1,
//       courseId: course.id,
//     },
//   });

//   const section2 = await prisma.section.create({
//     data: {
//       title: 'Frontend Development with React',
//       orderIndex: 2,
//       courseId: course.id,
//     },
//   });

//   const section3 = await prisma.section.create({
//     data: {
//       title: 'Backend Development with Node.js',
//       orderIndex: 3,
//       courseId: course.id,
//     },
//   });

//   console.log('✓ Created sections');

//   // Create topics
//   const topic1 = await prisma.topic.create({
//     data: {
//       title: 'Introduction to HTML',
//       videoUrl: 'https://example.com/videos/html-intro.mp4',
//       durationSeconds: 600,
//       orderIndex: 1,
//       sectionId: section1.id,
//       isFree: true,
//     },
//   });

//   const topic2 = await prisma.topic.create({
//     data: {
//       title: 'HTML Basics & Semantics',
//       videoUrl: 'https://example.com/videos/html-basics.mp4',
//       durationSeconds: 900,
//       orderIndex: 2,
//       sectionId: section1.id,
//       isFree: false,
//     },
//   });

//   const topic3 = await prisma.topic.create({
//     data: {
//       title: 'Introduction to CSS',
//       videoUrl: 'https://example.com/videos/css-intro.mp4',
//       durationSeconds: 720,
//       orderIndex: 1,
//       sectionId: section2.id,
//       isFree: false,
//     },
//   });

//   const topic5 = await prisma.topic.create({
//     data: {
//       title: 'React Hooks (useState, useEffect)',
//       videoUrl: 'https://example.com/videos/react-hooks.mp4',
//       durationSeconds: 1800, // 30 minutes
//       orderIndex: 2,
//       sectionId: section2.id,
//       isFree: false,
//     },
//   });

//   const topic6 = await prisma.topic.create({
//     data: {
//       title: 'Setting up Node.js and Express',
//       videoUrl: 'https://example.com/videos/nodejs-setup.mp4',
//       durationSeconds: 900, // 15 minutes
//       orderIndex: 1,
//       sectionId: section3.id,
//       isFree: false,
//     },
//   });

//   console.log('✓ Created topics');

//   // Create course preview (free preview topics)
//   await prisma.coursePreview.upsert({
//     where: { courseId: course.id },
//     update: { previewTopicIds: [topic1.id] },
//     create: {
//       courseId: course.id,
//       previewTopicIds: [topic1.id],
//     },
//   });

//   console.log('✓ Created course preview');

//   // Update course statistics
//   const totalDuration =
//     topic1.durationSeconds +
//     topic2.durationSeconds +
//     topic3.durationSeconds +
//     topic5.durationSeconds +
//     topic6.durationSeconds;
//   await prisma.course.update({
//     where: { id: course.id },
//     data: {
//       totalDurationMinutes: Math.round(totalDuration / 60),
//       totalLectures: 5,
//     },
//   });

//   console.log('✓ Updated course statistics');

//   // Create additional students for reviews
//   const student2 = await prisma.user.upsert({
//     where: { email: 'student2@example.com' },
//     update: {},
//     create: {
//       firstName: 'Bob',
//       lastName: 'Johnson',
//       email: 'student2@example.com',
//       password: hashedPassword,
//       role: 'STUDENT',
//       emailVerified: true,
//     },
//   });

//   const student3 = await prisma.user.upsert({
//     where: { email: 'student3@example.com' },
//     update: {},
//     create: {
//       firstName: 'Alice',
//       lastName: 'Williams',
//       email: 'student3@example.com',
//       password: hashedPassword,
//       role: 'STUDENT',
//       emailVerified: true,
//     },
//   });

//   console.log('✓ Created additional students');

//   // Create enrollments
//   const enrollment1 = await prisma.enrollment.upsert({
//     where: {
//       userId_courseId: {
//         userId: student.id,
//         courseId: course.id,
//       },
//     },
//     update: {},
//     create: {
//       userId: student.id,
//       courseId: course.id,
//       progressPercentage: 25.5,
//     },
//   });

//   const enrollment2 = await prisma.enrollment.upsert({
//     where: {
//       userId_courseId: {
//         userId: student2.id,
//         courseId: course.id,
//       },
//     },
//     update: {},
//     create: {
//       userId: student2.id,
//       courseId: course.id,
//       progressPercentage: 60.0,
//     },
//   });

//   const enrollment3 = await prisma.enrollment.upsert({
//     where: {
//       userId_courseId: {
//         userId: student3.id,
//         courseId: course.id,
//       },
//     },
//     update: {},
//     create: {
//       userId: student3.id,
//       courseId: course.id,
//       progressPercentage: 100.0,
//       isCompleted: true,
//       completedAt: new Date(),
//     },
//   });

//   console.log('✓ Created enrollments');

//   // Update course total students
//   await prisma.course.update({
//     where: { id: course.id },
//     data: {
//       totalStudents: 3,
//     },
//   });

//   // Create reviews (only enrolled students can be verified buyers)
//   const review1 = await prisma.review.create({
//     data: {
//       userId: student.id,
//       courseId: course.id,
//       rating: 5,
//       comment:
//         'Excellent course! Very comprehensive and well-structured. The instructor explains everything clearly.',
//       isVerifiedBuyer: true,
//       helpfulCount: 12,
//     },
//   });

//   const review2 = await prisma.review.create({
//     data: {
//       userId: student2.id,
//       courseId: course.id,
//       rating: 4,
//       comment:
//         'Great content, but could use more practical examples. Overall a good learning experience.',
//       isVerifiedBuyer: true,
//       helpfulCount: 8,
//     },
//   });

//   const review3 = await prisma.review.create({
//     data: {
//       userId: student3.id,
//       courseId: course.id,
//       rating: 5,
//       comment:
//         "Best course I've taken! Completed it in 2 weeks and learned so much. Highly recommended!",
//       isVerifiedBuyer: true,
//       helpfulCount: 15,
//     },
//   });

//   // Create a review from a non-enrolled user (not verified buyer)
//   const student4 = await prisma.user.upsert({
//     where: { email: 'student4@example.com' },
//     update: {},
//     create: {
//       firstName: 'Charlie',
//       lastName: 'Brown',
//       email: 'student4@example.com',
//       password: hashedPassword,
//       role: 'STUDENT',
//       emailVerified: true,
//     },
//   });

//   const review4 = await prisma.review.create({
//     data: {
//       userId: student4.id,
//       courseId: course.id,
//       rating: 3,
//       comment: "Looks interesting, but haven't enrolled yet.",
//       isVerifiedBuyer: false,
//       helpfulCount: 2,
//     },
//   });

//   console.log('✓ Created reviews');

//   // Update course average rating and rating count
//   const allReviews = await prisma.review.findMany({
//     where: { courseId: course.id },
//     select: { rating: true },
//   });

//   const totalRatings = allReviews.reduce((sum, r) => sum + r.rating, 0);
//   const averageRating = totalRatings / allReviews.length;

//   await prisma.course.update({
//     where: { id: course.id },
//     data: {
//       averageRating,
//       ratingCount: allReviews.length,
//     },
//   });

//   console.log('✓ Updated course ratings');

//   // Create assessments for sections
//   const quiz1 = await prisma.assessment.create({
//     data: {
//       type: 'QUIZ',
//       title: 'Section 1 Quiz: HTML Fundamentals',
//       description: 'Test your knowledge on HTML basics',
//       instructions: 'Answer all questions. You have 30 minutes to complete this quiz.',
//       sectionId: section1.id,
//       questions: [
//         {
//           question: 'What does HTML stand for?',
//           type: 'multiple-choice',
//           options: [
//             'HyperText Markup Language',
//             'High Tech Modern Language',
//             'Home Tool Markup Language',
//             'Hyperlink and Text Markup Language',
//           ],
//           correctAnswer: 'HyperText Markup Language',
//           points: 10,
//         },
//         {
//           question: 'Which HTML tag is used for the largest heading?',
//           type: 'multiple-choice',
//           options: ['<h1>', '<h6>', '<heading>', '<head>'],
//           correctAnswer: '<h1>',
//           points: 10,
//         },
//         {
//           question: 'What is the purpose of semantic HTML?',
//           type: 'short-answer',
//           correctAnswer: 'To provide meaning and structure to web content',
//           points: 20,
//         },
//       ],
//       timeLimit: 30,
//       passingScore: 70,
//       maxAttempts: 3,
//       isAutoGraded: true,
//       totalPoints: 100,
//     },
//   });

//   const assignment1 = await prisma.assessment.create({
//     data: {
//       type: 'ASSIGNMENT',
//       title: 'Project: Build a Personal Portfolio Website',
//       description: 'Create a personal portfolio website using HTML and CSS',
//       instructions:
//         'Build a fully functional portfolio website with at least 3 sections: About, Projects, and Contact. Submit your HTML and CSS files, along with a screenshot of the final result.',
//       sectionId: section2.id,
//       attachments: ['https://example.com/files/portfolio-requirements.pdf'],
//       maxFileSize: 10,
//       allowedFileTypes: ['zip', 'html', 'css', 'png', 'jpg'],
//       dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
//       totalPoints: 100,
//       passingScore: 60,
//     },
//   });

//   console.log('✓ Created assessments');

//   // Create topic progress for student (completing section 1 topics)
//   await prisma.userProgress.createMany({
//     data: [
//       {
//         userId: student.id,
//         topicId: topic1.id,
//         isCompleted: true,
//         videoPosition: 600,
//         completionPercentage: 100,
//         completedAt: new Date(),
//         lastWatchedAt: new Date(),
//       },
//       {
//         userId: student.id,
//         topicId: topic2.id,
//         isCompleted: true,
//         videoPosition: 900,
//         completionPercentage: 100,
//         completedAt: new Date(),
//         lastWatchedAt: new Date(),
//       },
//     ],
//   });

//   console.log('✓ Created topic progress');

//   // Create section completion for section 1 (topics completed)
//   const section1Completion = await prisma.sectionCompletion.create({
//     data: {
//       userId: student.id,
//       sectionId: section1.id,
//       topicsCompleted: 2,
//       totalTopics: 2,
//       isTopicsCompleted: true,
//       assessmentPassed: false,
//       nextSectionUnlocked: false,
//     },
//   });

//   console.log('✓ Created section completion');

//   // Create quiz submission for student (passed)
//   const quizSubmission1 = await prisma.assessmentSubmission.create({
//     data: {
//       assessmentId: quiz1.id,
//       userId: student.id,
//       status: 'PASSED',
//       answers: {
//         question_0: 'HyperText Markup Language',
//         question_1: '<h1>',
//         question_2: 'To provide meaning and structure to web content',
//       },
//       score: 85,
//       autoGraded: true,
//       grade: 85,
//       isPassed: true,
//       attemptNumber: 1,
//       submittedAt: new Date(),
//     },
//   });

//   // Update section completion to mark assessment as passed
//   await prisma.sectionCompletion.update({
//     where: { id: section1Completion.id },
//     data: {
//       assessmentPassed: true,
//       nextSectionUnlocked: true,
//       completedAt: new Date(),
//     },
//   });

//   // Unlock section 2 for student
//   await prisma.sectionCompletion.create({
//     data: {
//       userId: student.id,
//       sectionId: section2.id,
//       topicsCompleted: 0,
//       totalTopics: 2,
//       isTopicsCompleted: false,
//       assessmentPassed: false,
//       nextSectionUnlocked: true, // Unlocked because section 1 was passed
//     },
//   });

//   console.log('✓ Created quiz submission and unlocked next section');

//   // Create assignment submission for student2 (pending evaluation)
//   await prisma.userProgress.createMany({
//     data: [
//       {
//         userId: student2.id,
//         topicId: topic3.id,
//         isCompleted: true,
//         videoPosition: 720,
//         completionPercentage: 100,
//         completedAt: new Date(),
//         lastWatchedAt: new Date(),
//       },
//       {
//         userId: student2.id,
//         topicId: topic5.id,
//         isCompleted: true,
//         videoPosition: 1800,
//         completionPercentage: 100,
//         completedAt: new Date(),
//         lastWatchedAt: new Date(),
//       },
//     ],
//   });

//   const section2Completion = await prisma.sectionCompletion.create({
//     data: {
//       userId: student2.id,
//       sectionId: section2.id,
//       topicsCompleted: 2,
//       totalTopics: 2,
//       isTopicsCompleted: true,
//       assessmentPassed: false,
//       nextSectionUnlocked: false,
//     },
//   });

//   const assignmentSubmission1 = await prisma.assessmentSubmission.create({
//     data: {
//       assessmentId: assignment1.id,
//       userId: student2.id,
//       status: 'PENDING',
//       submissionFiles: [
//         'https://example.com/uploads/portfolio.zip',
//         'https://example.com/uploads/portfolio-screenshot.png',
//       ],
//       submissionText:
//         'I have completed the portfolio website project. The website includes an About section with my bio, a Projects section showcasing 3 projects, and a Contact form. All files are included in the zip file.',
//       attemptNumber: 1,
//       submittedAt: new Date(),
//     },
//   });

//   console.log('✓ Created assignment submission (pending evaluation)');

//   // Create a failed quiz attempt for student3
//   const quizSubmission2 = await prisma.assessmentSubmission.create({
//     data: {
//       assessmentId: quiz1.id,
//       userId: student3.id,
//       status: 'FAILED',
//       answers: {
//         question_0: 'High Tech Modern Language', // Wrong answer
//         question_1: '<h1>', // Correct
//         question_2: 'To style web pages', // Wrong answer
//       },
//       score: 33.33,
//       autoGraded: true,
//       grade: 33.33,
//       isPassed: false,
//       attemptNumber: 1,
//       submittedAt: new Date(),
//     },
//   });

//   console.log('✓ Created failed quiz submission');

//   console.log('\n🎉 Database seeded successfully!');
//   console.log('\nTest data:');
//   console.log('- Instructor ID:', instructor.id);
//   console.log('- Student IDs:', student.id, student2.id, student3.id, student4.id);
//   console.log('- Course ID:', course.id);
//   console.log('- Category IDs:');
//   console.log('  * Web Development:', categoryWebDev.id);
//   console.log('  * Mobile Development:', categoryMobileDev.id);
//   console.log('  * Data Science:', categoryDataScience.id);
//   console.log('  * DevOps:', categoryDevOps.id);
//   console.log('  * Design:', categoryDesign.id);
//   console.log('  * Business:', categoryBusiness.id);
//   console.log('- Section IDs:', section1.id, section2.id, section3.id);
//   console.log('- Topic IDs:', topic1.id, topic2.id, topic3.id, topic5.id, topic6.id);
//   console.log('- Enrollment IDs:', enrollment1.id, enrollment2.id, enrollment3.id);
//   console.log('- Review IDs:', review1.id, review2.id, review3.id, review4.id);
//   console.log('- Assessment IDs:', quiz1.id, assignment1.id);
//   console.log('- Submission IDs:', quizSubmission1.id, assignmentSubmission1.id, quizSubmission2.id);
//   console.log('\nCategory API Tests:');
//   console.log('  POST /api/categories');
//   console.log('  GET /api/categories');
//   console.log('  GET /api/categories/' + categoryWebDev.id);
//   console.log('  GET /api/categories/slug/web-development');
//   console.log('\nCourse Overview Test:');
//   console.log('  GET /api/courses/' + course.id + '/overview');
//   console.log('\nCourse Reviews Test:');
//   console.log('  GET /api/courses/' + course.id + '/reviews');
//   console.log('  POST /api/courses/' + course.id + '/reviews');
//   console.log('\nAssessment Tests:');
//   console.log('  GET /api/assessments/sections/' + section1.id);
//   console.log('  GET /api/assessments/sections/' + section1.id + '/completion-status');
//   console.log('  GET /api/assessments/sections/' + section1.id + '/unlock-status');
//   console.log('  POST /api/assessments/' + quiz1.id + '/submit');
//   console.log('  PUT /api/assessments/submissions/' + assignmentSubmission1.id + '/evaluate');
// }

// main()
//   .catch((e) => {
//     console.error('Error seeding database:', e);
//     process.exit(1);
//   })
//   .finally(async () => {
//     await prisma.$disconnect();
//   });

import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database with professional data...');

  const hashedPassword = await bcrypt.hash('Password123!', 10);

  // Create multiple professional instructors
  const instructors = await Promise.all([
    prisma.user.upsert({
      where: { email: 'sarah.chen@techacademy.com' },
      update: {},
      create: {
        firstName: 'Sarah',
        lastName: 'Chen',
        email: 'sarah.chen@techacademy.com',
        password: hashedPassword,
        role: 'INSTRUCTOR',
        emailVerified: true,
      },
    }),
    prisma.user.upsert({
      where: { email: 'mike.rodriguez@devmaster.com' },
      update: {},
      create: {
        firstName: 'Mike',
        lastName: 'Rodriguez',
        email: 'mike.rodriguez@devmaster.com',
        password: hashedPassword,
        role: 'INSTRUCTOR',
        emailVerified: true,
      },
    }),
    prisma.user.upsert({
      where: { email: 'dr.emma.wilson@datascience.com' },
      update: {},
      create: {
        firstName: 'Emma',
        lastName: 'Wilson',
        email: 'dr.emma.wilson@datascience.com',
        password: hashedPassword,
        role: 'INSTRUCTOR',
        emailVerified: true,
      },
    }),
    prisma.user.upsert({
      where: { email: 'alex.thompson@cloudguru.com' },
      update: {},
      create: {
        firstName: 'Alex',
        lastName: 'Thompson',
        email: 'alex.thompson@cloudguru.com',
        password: hashedPassword,
        role: 'INSTRUCTOR',
        emailVerified: true,
      },
    }),
  ]);

  console.log('✓ Created professional instructors');

  // Create students
  const students = await Promise.all([
    prisma.user.upsert({
      where: { email: 'student@example.com' },
      update: {},
      create: {
        firstName: 'Jane',
        lastName: 'Smith',
        email: 'student@example.com',
        password: hashedPassword,
        role: 'STUDENT',
        emailVerified: true,
      },
    }),
    prisma.user.upsert({
      where: { email: 'bob.johnson@email.com' },
      update: {},
      create: {
        firstName: 'Bob',
        lastName: 'Johnson',
        email: 'bob.johnson@email.com',
        password: hashedPassword,
        role: 'STUDENT',
        emailVerified: true,
      },
    }),
    prisma.user.upsert({
      where: { email: 'alice.williams@email.com' },
      update: {},
      create: {
        firstName: 'Alice',
        lastName: 'Williams',
        email: 'alice.williams@email.com',
        password: hashedPassword,
        role: 'STUDENT',
        emailVerified: true,
      },
    }),
  ]);

  console.log('✓ Created students');

  // Create comprehensive categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: 'web-development' },
      update: {},
      create: {
        name: 'Web Development',
        slug: 'web-development',
        description: 'Master modern web development technologies and frameworks',
      },
    }),
    prisma.category.upsert({
      where: { slug: 'mobile-development' },
      update: {},
      create: {
        name: 'Mobile Development',
        slug: 'mobile-development',
        description: 'Build native and cross-platform mobile applications',
      },
    }),
    prisma.category.upsert({
      where: { slug: 'data-science' },
      update: {},
      create: {
        name: 'Data Science & AI',
        slug: 'data-science',
        description: 'Master data analysis, machine learning, and artificial intelligence',
      },
    }),
    prisma.category.upsert({
      where: { slug: 'devops-cloud' },
      update: {},
      create: {
        name: 'DevOps & Cloud',
        slug: 'devops-cloud',
        description: 'Learn CI/CD, Docker, Kubernetes, and cloud infrastructure',
      },
    }),
    prisma.category.upsert({
      where: { slug: 'programming-languages' },
      update: {},
      create: {
        name: 'Programming Languages',
        slug: 'programming-languages',
        description: 'Master programming languages from fundamentals to advanced concepts',
      },
    }),
    prisma.category.upsert({
      where: { slug: 'software-engineering' },
      update: {},
      create: {
        name: 'Software Engineering',
        slug: 'software-engineering',
        description: 'Software architecture, design patterns, and engineering principles',
      },
    }),
  ]);

  console.log('✓ Created categories');

  // Create professional courses with comprehensive data
  const courses = await Promise.all([
    // Full Stack Web Development Course
    prisma.course.create({
      data: {
        title: 'Complete React & Node.js Full Stack Development',
        slug: 'complete-react-nodejs-full-stack-development',
        description: 'Build modern, scalable web applications with React, Node.js, and PostgreSQL. Learn industry best practices, deployment strategies, and real-world project development.',
        thumbnailUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400',
        introVideoUrl: 'https://example.com/videos/react-node-intro.mp4',
        promoVideoUrl: 'https://example.com/videos/react-node-promo.mp4',
        status: 'PUBLISHED',
        price: 129.99,
        discountedPrice: 89.99,
        instructorId: instructors[0].id,
        categoryId: categories[0].id,
        level: 'INTERMEDIATE',
        language: 'English',
        captionsAvailable: true,
        isFeatured: true,
        requirementsList: [
          'Basic JavaScript knowledge',
          'Understanding of HTML/CSS',
          'Computer with 8GB RAM',
          'Node.js installed'
        ],
        learningOutcomesList: [
          'Build full-stack applications with React and Node.js',
          'Implement RESTful APIs and database integration',
          'Deploy applications to cloud platforms',
          'Apply industry best practices and testing',
          'Work with modern development tools and workflows'
        ],
        targetAudience: [
          'Aspiring full-stack developers',
          'Frontend developers expanding to backend',
          'Computer science students',
          'Career changers entering tech'
        ],
        totalDurationMinutes: 2880, // 48 hours
        totalLectures: 156,
        averageRating: 4.8,
        ratingCount: 1247,
        totalStudents: 8500,
      } as any,
    }),

    // Advanced Python & Data Science Course
    prisma.course.create({
      data: {
        title: 'Advanced Python for Data Science & Machine Learning',
        slug: 'advanced-python-data-science-machine-learning',
        description: 'Master Python programming for data analysis, visualization, and machine learning. Work with real datasets and build predictive models using industry-standard tools.',
        thumbnailUrl: 'https://images.unsplash.com/photo-1526379879527-8559ecfcaec0?w=400',
        introVideoUrl: 'https://example.com/videos/python-ds-intro.mp4',
        status: 'PUBLISHED',
        price: 149.99,
        discountedPrice: 99.99,
        instructorId: instructors[2].id,
        categoryId: categories[2].id,
        level: 'ADVANCED',
        language: 'English',
        captionsAvailable: true,
        isFeatured: true,
        requirementsList: [
          'Basic Python programming knowledge',
          'Understanding of algebra and statistics',
          'Jupyter Notebook installed',
          '8GB RAM recommended'
        ],
        learningOutcomesList: [
          'Advanced data manipulation with Pandas',
          'Machine learning model development',
          'Data visualization with Matplotlib and Seaborn',
          'Statistical analysis and hypothesis testing',
          'Real-world data science project completion'
        ],
        targetAudience: [
          'Data analysts and scientists',
          'Python developers',
          'Researchers and academics',
          'Business intelligence professionals'
        ],
        totalDurationMinutes: 3600, // 60 hours
        totalLectures: 189,
        averageRating: 4.9,
        ratingCount: 892,
        totalStudents: 5200,
      } as any,
    }),

    // DevOps & Kubernetes Course
    prisma.course.create({
      data: {
        title: 'DevOps Masterclass: Docker, Kubernetes & AWS',
        slug: 'devops-masterclass-docker-kubernetes-aws',
        description: 'Complete DevOps training covering containerization, orchestration, and cloud deployment. Learn to build scalable, resilient infrastructure with industry tools.',
        thumbnailUrl: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=400',
        introVideoUrl: 'https://example.com/videos/devops-intro.mp4',
        status: 'PUBLISHED',
        price: 159.99,
        discountedPrice: 119.99,
        instructorId: instructors[3].id,
        categoryId: categories[3].id,
        level: 'INTERMEDIATE',
        language: 'English',
        captionsAvailable: true,
        requirementsList: [
          'Basic Linux command line knowledge',
          'Understanding of software development',
          'AWS free tier account',
          'Docker installed'
        ],
        learningOutcomesList: [
          'Containerize applications with Docker',
          'Orchestrate with Kubernetes clusters',
          'Implement CI/CD pipelines',
          'Manage cloud infrastructure on AWS',
          'Monitor and troubleshoot production systems'
        ],
        targetAudience: [
          'Software developers',
          'System administrators',
          'Cloud engineers',
          'IT professionals'
        ],
        totalDurationMinutes: 4200, // 70 hours
        totalLectures: 203,
        averageRating: 4.7,
        ratingCount: 654,
        totalStudents: 3800,
      } as any,
    }),

    // Mobile Development with Flutter
    prisma.course.create({
      data: {
        title: 'Flutter & Dart - Complete Cross-Platform Development',
        slug: 'flutter-dart-complete-cross-platform-development',
        description: 'Build beautiful, native-quality iOS and Android apps with Flutter. Learn Dart programming, state management, and publish to app stores.',
        thumbnailUrl: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400',
        status: 'DRAFT',
        price: 109.99,
        instructorId: instructors[1].id,
        categoryId: categories[1].id,
        level: 'BEGINNER',
        language: 'English',
        captionsAvailable: false,
        requirementsList: [
          'Basic programming concepts',
          'Computer with internet',
          'Android Studio or VS Code'
        ],
        learningOutcomesList: [
          'Build cross-platform mobile apps',
          'Master Dart programming language',
          'Implement state management solutions',
          'Design beautiful UIs with Flutter widgets',
          'Publish to Apple App Store and Google Play'
        ],
        targetAudience: [
          'Beginner mobile developers',
          'Web developers expanding to mobile',
          'Entrepreneurs building apps',
          'Computer science students'
        ],
        totalDurationMinutes: 2400, // 40 hours
        totalLectures: 134,
      } as any,
    }),
  ]);

  console.log('✓ Created professional courses');

  // Create comprehensive instructor profiles
  const instructorProfiles = await Promise.all([
    prisma.instructorProfile.upsert({
      where: { userId: instructors[0].id },
      update: {},
      create: {
        userId: instructors[0].id,
        headline: 'Senior Full Stack Engineer & Tech Lead',
        bio: '10+ years experience building scalable web applications. Former Tech Lead at Google, currently CTO at TechStart Inc. Passionate about teaching clean code and best practices.',
        totalStudents: 28500,
        totalCoursesCreated: 8,
        averageRating: 4.8,
        ratingCount: 12400,
      },
    }),
    prisma.instructorProfile.upsert({
      where: { userId: instructors[1].id },
      update: {},
      create: {
        userId: instructors[1].id,
        headline: 'Mobile Development Expert & App Entrepreneur',
        bio: 'Created 15+ successful mobile apps with millions of downloads. Specialized in Flutter, React Native, and native iOS/Android development. Startup founder and mentor.',
        totalStudents: 15600,
        totalCoursesCreated: 6,
        averageRating: 4.7,
        ratingCount: 8200,
      },
    }),
    prisma.instructorProfile.upsert({
      where: { userId: instructors[2].id },
      update: {},
      create: {
        userId: instructors[2].id,
        headline: 'PhD in Data Science & AI Researcher',
        bio: 'Lead Data Scientist at Fortune 500 company. PhD in Machine Learning from Stanford. Published researcher and conference speaker. Focused on practical AI applications.',
        totalStudents: 19200,
        totalCoursesCreated: 7,
        averageRating: 4.9,
        ratingCount: 10500,
      },
    }),
    prisma.instructorProfile.upsert({
      where: { userId: instructors[3].id },
      update: {},
      create: {
        userId: instructors[3].id,
        headline: 'DevOps Architect & Cloud Consultant',
        bio: '15+ years in infrastructure and cloud architecture. AWS Certified Solutions Architect. Helped scale startups to enterprise systems. Open source contributor.',
        totalStudents: 13400,
        totalCoursesCreated: 5,
        averageRating: 4.8,
        ratingCount: 7200,
      },
    }),
  ]);

  console.log('✓ Created instructor profiles');

  // Create skills and link to instructors
  const skills = await Promise.all([
    prisma.skill.upsert({ where: { name: 'React' }, update: {}, create: { name: 'React' } }),
    prisma.skill.upsert({ where: { name: 'Node.js' }, update: {}, create: { name: 'Node.js' } }),
    prisma.skill.upsert({ where: { name: 'TypeScript' }, update: {}, create: { name: 'TypeScript' } }),
    prisma.skill.upsert({ where: { name: 'Python' }, update: {}, create: { name: 'Python' } }),
    prisma.skill.upsert({ where: { name: 'Machine Learning' }, update: {}, create: { name: 'Machine Learning' } }),
    prisma.skill.upsert({ where: { name: 'Docker' }, update: {}, create: { name: 'Docker' } }),
    prisma.skill.upsert({ where: { name: 'Kubernetes' }, update: {}, create: { name: 'Kubernetes' } }),
    prisma.skill.upsert({ where: { name: 'AWS' }, update: {}, create: { name: 'AWS' } }),
    prisma.skill.upsert({ where: { name: 'Flutter' }, update: {}, create: { name: 'Flutter' } }),
    prisma.skill.upsert({ where: { name: 'Dart' }, update: {}, create: { name: 'Dart' } }),
  ]);

  // Link skills to instructors
  await prisma.instructorSkill.createMany({
    data: [
      { profileId: instructorProfiles[0].id, skillId: skills[0].id },
      { profileId: instructorProfiles[0].id, skillId: skills[1].id },
      { profileId: instructorProfiles[0].id, skillId: skills[2].id },
      { profileId: instructorProfiles[1].id, skillId: skills[8].id },
      { profileId: instructorProfiles[1].id, skillId: skills[9].id },
      { profileId: instructorProfiles[2].id, skillId: skills[3].id },
      { profileId: instructorProfiles[2].id, skillId: skills[4].id },
      { profileId: instructorProfiles[3].id, skillId: skills[5].id },
      { profileId: instructorProfiles[3].id, skillId: skills[6].id },
      { profileId: instructorProfiles[3].id, skillId: skills[7].id },
    ],
    skipDuplicates: true,
  });

  console.log('✓ Created and linked instructor skills');

  // Create comprehensive curriculum for the first course (React & Node.js)
  const fullStackCourse = courses[0];
  
  // Create detailed sections for full stack course
  const sections = await Promise.all([
    prisma.section.create({
      data: {
        title: 'Course Overview & Setup',
        description: 'Get started with the course, set up your development environment, and understand the learning path.',
        orderIndex: 1,
        courseId: fullStackCourse.id,
      },
    }),
    prisma.section.create({
      data: {
        title: 'Modern JavaScript Fundamentals',
        description: 'Master modern JavaScript features essential for React and Node.js development.',
        orderIndex: 2,
        courseId: fullStackCourse.id,
      },
    }),
    prisma.section.create({
      data: {
        title: 'React Fundamentals & Components',
        description: 'Learn React from scratch - components, JSX, props, and state management.',
        orderIndex: 3,
        courseId: fullStackCourse.id,
      },
    }),
    prisma.section.create({
      data: {
        title: 'Advanced React & Hooks',
        description: 'Deep dive into React Hooks, Context API, and advanced patterns.',
        orderIndex: 4,
        courseId: fullStackCourse.id,
      },
    }),
    prisma.section.create({
      data: {
        title: 'Node.js & Express Backend',
        description: 'Build robust backend APIs with Node.js, Express, and middleware.',
        orderIndex: 5,
        courseId: fullStackCourse.id,
      },
    }),
    prisma.section.create({
      data: {
        title: 'Database Integration with PostgreSQL',
        description: 'Connect your application to PostgreSQL and implement CRUD operations.',
        orderIndex: 6,
        courseId: fullStackCourse.id,
      },
    }),
    prisma.section.create({
      data: {
        title: 'Full Stack Project Development',
        description: 'Build a complete full-stack application integrating frontend and backend.',
        orderIndex: 7,
        courseId: fullStackCourse.id,
      },
    }),
    prisma.section.create({
      data: {
        title: 'Testing & Deployment',
        description: 'Learn testing strategies and deploy your application to production.',
        orderIndex: 8,
        courseId: fullStackCourse.id,
      },
    }),
  ]);

  console.log('✓ Created comprehensive course sections');

  // Create detailed topics for each section
  const topics = await Promise.all([
    // Section 1: Course Overview & Setup
    prisma.topic.create({
      data: {
        title: 'Welcome to the Course',
        description: 'Course introduction, learning objectives, and what you will build.',
        videoUrl: 'https://example.com/videos/welcome.mp4',
        durationSeconds: 600,
        orderIndex: 1,
        sectionId: sections[0].id,
        isFree: true,
      },
    }),
    prisma.topic.create({
      data: {
        title: 'Development Environment Setup',
        description: 'Install Node.js, VS Code, and essential extensions for development.',
        videoUrl: 'https://example.com/videos/setup.mp4',
        durationSeconds: 900,
        orderIndex: 2,
        sectionId: sections[0].id,
        isFree: true,
      },
    }),

    // Section 2: Modern JavaScript
    prisma.topic.create({
      data: {
        title: 'ES6+ Features: Arrow Functions & Destructuring',
        description: 'Master modern JavaScript syntax and features.',
        videoUrl: 'https://example.com/videos/es6-features.mp4',
        durationSeconds: 1200,
        orderIndex: 1,
        sectionId: sections[1].id,
        isFree: false,
      },
    }),
    prisma.topic.create({
      data: {
        title: 'Async/Await & Promises',
        description: 'Understand asynchronous JavaScript and modern patterns.',
        videoUrl: 'https://example.com/videos/async-await.mp4',
        durationSeconds: 1500,
        orderIndex: 2,
        sectionId: sections[1].id,
        isFree: false,
      },
    }),

    // Section 3: React Fundamentals
    prisma.topic.create({
      data: {
        title: 'React Components & JSX',
        description: 'Create your first React components and understand JSX syntax.',
        videoUrl: 'https://example.com/videos/react-components.mp4',
        durationSeconds: 1800,
        orderIndex: 1,
        sectionId: sections[2].id,
        isFree: false,
      },
    }),
    prisma.topic.create({
      data: {
        title: 'Props & State Management',
        description: 'Pass data between components and manage component state.',
        videoUrl: 'https://example.com/videos/props-state.mp4',
        durationSeconds: 2100,
        orderIndex: 2,
        sectionId: sections[2].id,
        isFree: false,
      },
    }),

    // Section 4: Advanced React
    prisma.topic.create({
      data: {
        title: 'React Hooks: useState & useEffect',
        description: 'Master the most important React Hooks for state and side effects.',
        videoUrl: 'https://example.com/videos/react-hooks.mp4',
        durationSeconds: 2400,
        orderIndex: 1,
        sectionId: sections[3].id,
        isFree: false,
      },
    }),
    prisma.topic.create({
      data: {
        title: 'Custom Hooks & Context API',
        description: 'Create reusable custom hooks and manage global state with Context.',
        videoUrl: 'https://example.com/videos/custom-hooks.mp4',
        durationSeconds: 2700,
        orderIndex: 2,
        sectionId: sections[3].id,
        isFree: false,
      },
    }),

    // Section 5: Node.js Backend
    prisma.topic.create({
      data: {
        title: 'Node.js Fundamentals & Express Setup',
        description: 'Set up Express server and understand Node.js fundamentals.',
        videoUrl: 'https://example.com/videos/node-express.mp4',
        durationSeconds: 1800,
        orderIndex: 1,
        sectionId: sections[4].id,
        isFree: false,
      },
    }),
    prisma.topic.create({
      data: {
        title: 'RESTful API Design & Middleware',
        description: 'Design proper REST APIs and implement middleware for authentication.',
        videoUrl: 'https://example.com/videos/rest-api.mp4',
        durationSeconds: 2100,
        orderIndex: 2,
        sectionId: sections[4].id,
        isFree: false,
      },
    }),

    // Section 6: Database Integration
    prisma.topic.create({
      data: {
        title: 'PostgreSQL Setup & Connection',
        description: 'Set up PostgreSQL database and connect from Node.js application.',
        videoUrl: 'https://example.com/videos/postgres-setup.mp4',
        durationSeconds: 1500,
        orderIndex: 1,
        sectionId: sections[5].id,
        isFree: false,
      },
    }),
    prisma.topic.create({
      data: {
        title: 'CRUD Operations & Data Modeling',
        description: 'Implement Create, Read, Update, Delete operations with proper data models.',
        videoUrl: 'https://example.com/videos/crud-operations.mp4',
        durationSeconds: 2400,
        orderIndex: 2,
        sectionId: sections[5].id,
        isFree: false,
      },
    }),

    // Section 7: Full Stack Project
    prisma.topic.create({
      data: {
        title: 'Project Planning & Architecture',
        description: 'Plan the full-stack project and design the application architecture.',
        videoUrl: 'https://example.com/videos/project-planning.mp4',
        durationSeconds: 1200,
        orderIndex: 1,
        sectionId: sections[6].id,
        isFree: false,
      },
    }),
    prisma.topic.create({
      data: {
        title: 'Frontend-Backend Integration',
        description: 'Connect React frontend with Node.js backend and handle API calls.',
        videoUrl: 'https://example.com/videos/frontend-backend.mp4',
        durationSeconds: 2700,
        orderIndex: 2,
        sectionId: sections[6].id,
        isFree: false,
      },
    }),

    // Section 8: Testing & Deployment
    prisma.topic.create({
      data: {
        title: 'Unit Testing & Integration Testing',
        description: 'Write tests for React components and Node.js APIs.',
        videoUrl: 'https://example.com/videos/testing.mp4',
        durationSeconds: 2100,
        orderIndex: 1,
        sectionId: sections[7].id,
        isFree: false,
      },
    }),
    prisma.topic.create({
      data: {
        title: 'Deployment to Cloud Platforms',
        description: 'Deploy your full-stack application to Heroku, Netlify, or AWS.',
        videoUrl: 'https://example.com/videos/deployment.mp4',
        durationSeconds: 1800,
        orderIndex: 2,
        sectionId: sections[7].id,
        isFree: false,
      },
    }),
  ]);

  console.log('✓ Created comprehensive course topics');

  // Create course preview with free topics
  await prisma.coursePreview.upsert({
    where: { courseId: fullStackCourse.id },
    update: { previewTopicIds: [topics[0].id, topics[1].id] },
    create: {
      courseId: fullStackCourse.id,
      previewTopicIds: [topics[0].id, topics[1].id],
    },
  });

  // Create learning objectives for the course
  await prisma.learningObjective.createMany({
    data: [
      { courseId: fullStackCourse.id, text: 'Build complete full-stack web applications from scratch', orderIndex: 0 },
      { courseId: fullStackCourse.id, text: 'Master React with Hooks, Context, and modern patterns', orderIndex: 1 },
      { courseId: fullStackCourse.id, text: 'Develop robust RESTful APIs with Node.js and Express', orderIndex: 2 },
      { courseId: fullStackCourse.id, text: 'Integrate PostgreSQL databases with proper data modeling', orderIndex: 3 },
      { courseId: fullStackCourse.id, text: 'Implement authentication and authorization systems', orderIndex: 4 },
      { courseId: fullStackCourse.id, text: 'Deploy applications to cloud platforms with CI/CD', orderIndex: 5 },
      { courseId: fullStackCourse.id, text: 'Write comprehensive tests for frontend and backend', orderIndex: 6 },
    ],
  });

  // Create course requirements
  await prisma.requirement.createMany({
    data: [
      { courseId: fullStackCourse.id, text: 'Basic understanding of HTML, CSS, and JavaScript', orderIndex: 0 },
      { courseId: fullStackCourse.id, text: 'Computer with 8GB RAM and modern processor', orderIndex: 1 },
      { courseId: fullStackCourse.id, text: 'Node.js and npm installed (we will cover setup)', orderIndex: 2 },
      { courseId: fullStackCourse.id, text: 'Willingness to learn and practice coding regularly', orderIndex: 3 },
    ],
  });

  // Create tags and link to courses
  const courseTags = await Promise.all([
    prisma.tag.upsert({ where: { name: 'React' }, update: {}, create: { name: 'React' } }),
    prisma.tag.upsert({ where: { name: 'Node.js' }, update: {}, create: { name: 'Node.js' } }),
    prisma.tag.upsert({ where: { name: 'JavaScript' }, update: {}, create: { name: 'JavaScript' } }),
    prisma.tag.upsert({ where: { name: 'Full Stack' }, update: {}, create: { name: 'Full Stack' } }),
    prisma.tag.upsert({ where: { name: 'Web Development' }, update: {}, create: { name: 'Web Development' } }),
    prisma.tag.upsert({ where: { name: 'PostgreSQL' }, update: {}, create: { name: 'PostgreSQL' } }),
    prisma.tag.upsert({ where: { name: 'Express.js' }, update: {}, create: { name: 'Express.js' } }),
    prisma.tag.upsert({ where: { name: 'API Development' }, update: {}, create: { name: 'API Development' } }),
  ]);

  // Link tags to the full stack course
  await prisma.courseTag.createMany({
    data: courseTags.map((tag, index) => ({
      courseId: fullStackCourse.id,
      tagId: tag.id,
    })),
    skipDuplicates: true,
  });

  console.log('✓ Created course metadata (objectives, requirements, tags)');

  // Create enrollments
  const enrollments = await Promise.all([
    prisma.enrollment.create({
      data: {
        userId: students[0].id,
        courseId: fullStackCourse.id,
        progressPercentage: 35.5,
      },
    }),
    prisma.enrollment.create({
      data: {
        userId: students[1].id,
        courseId: fullStackCourse.id,
        progressPercentage: 72.0,
      },
    }),
    prisma.enrollment.create({
      data: {
        userId: students[2].id,
        courseId: fullStackCourse.id,
        progressPercentage: 100.0,
        isCompleted: true,
        completedAt: new Date(),
      },
    }),
  ]);

  console.log('✓ Created student enrollments');

  // Create professional reviews
  const reviews = await Promise.all([
    prisma.review.create({
      data: {
        userId: students[0].id,
        courseId: fullStackCourse.id,
        rating: 5,
        comment: 'Outstanding course! The curriculum is perfectly structured and the instructor explains complex concepts with incredible clarity. The real-world projects are exactly what I needed for my portfolio.',
        isVerifiedBuyer: true,
        helpfulCount: 24,
      },
    }),
    prisma.review.create({
      data: {
        userId: students[1].id,
        courseId: fullStackCourse.id,
        rating: 4,
        comment: 'Excellent content quality and production value. The exercises are challenging but rewarding. Would love to see more advanced topics covered in future updates.',
        isVerifiedBuyer: true,
        helpfulCount: 18,
      },
    }),
    prisma.review.create({
      data: {
        userId: students[2].id,
        courseId: fullStackCourse.id,
        rating: 5,
        comment: 'This course transformed my career! Went from basic JavaScript to building full-stack applications. Landed a junior developer position after completing the projects. Highly recommended!',
        isVerifiedBuyer: true,
        helpfulCount: 32,
      },
    }),
  ]);

  console.log('✓ Created professional reviews');

  // Create assessments for key sections
  const assessments = await Promise.all([
    // Quiz for JavaScript Fundamentals section
    prisma.assessment.create({
      data: {
        type: 'QUIZ',
        title: 'Modern JavaScript Concepts Assessment',
        description: 'Test your understanding of modern JavaScript features including ES6+, async/await, and functional programming concepts.',
        instructions: 'Complete all questions within the time limit. Focus on understanding the concepts rather than memorization.',
        sectionId: sections[1].id,
        questions: [
          {
            question: 'What is the main difference between let and var in JavaScript?',
            type: 'multiple-choice',
            options: [
              'let has block scope, var has function scope',
              'var is newer than let',
              'let is only for numbers',
              'There is no difference'
            ],
            correctAnswer: 'let has block scope, var has function scope',
            points: 10,
          },
          {
            question: 'Which method returns a promise in JavaScript?',
            type: 'multiple-choice',
            options: [
              'setTimeout',
              'fetch',
              'console.log',
              'document.getElementById'
            ],
            correctAnswer: 'fetch',
            points: 10,
          },
          {
            question: 'Explain the concept of "hoisting" in JavaScript.',
            type: 'short-answer',
            correctAnswer: 'Hoisting is JavaScript behavior where variable and function declarations are moved to the top of their containing scope during compilation.',
            points: 20,
          },
        ],
        timeLimit: 45,
        passingScore: 75,
        maxAttempts: 2,
        isAutoGraded: true,
        totalPoints: 100,
      },
    }),

    // Assignment for React section
    prisma.assessment.create({
      data: {
        type: 'ASSIGNMENT',
        title: 'Build a React Component Library',
        description: 'Create a reusable component library demonstrating React fundamentals including props, state, and event handling.',
        instructions: 'Build at least 5 reusable components with proper prop types and documentation. Include examples of state management and user interaction.',
        sectionId: sections[2].id,
        attachments: ['https://example.com/files/component-specs.pdf'],
        maxFileSize: 5,
        allowedFileTypes: ['zip', 'js', 'jsx', 'md'],
        dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days
        totalPoints: 100,
        passingScore: 70,
      },
    }),
  ]);

  console.log('✓ Created assessments');

  // Create user progress and submissions
  await prisma.userProgress.createMany({
    data: [
      // Student 1 progress (completed first 4 topics)
      { userId: students[0].id, topicId: topics[0].id, isCompleted: true, completionPercentage: 100, completedAt: new Date() },
      { userId: students[0].id, topicId: topics[1].id, isCompleted: true, completionPercentage: 100, completedAt: new Date() },
      { userId: students[0].id, topicId: topics[2].id, isCompleted: true, completionPercentage: 100, completedAt: new Date() },
      { userId: students[0].id, topicId: topics[3].id, isCompleted: true, completionPercentage: 100, completedAt: new Date() },
      
      // Student 2 progress (completed most topics)
      { userId: students[1].id, topicId: topics[0].id, isCompleted: true, completionPercentage: 100, completedAt: new Date() },
      { userId: students[1].id, topicId: topics[1].id, isCompleted: true, completionPercentage: 100, completedAt: new Date() },
      { userId: students[1].id, topicId: topics[2].id, isCompleted: true, completionPercentage: 100, completedAt: new Date() },
      { userId: students[1].id, topicId: topics[3].id, isCompleted: true, completionPercentage: 100, completedAt: new Date() },
      { userId: students[1].id, topicId: topics[4].id, isCompleted: true, completionPercentage: 100, completedAt: new Date() },
      { userId: students[1].id, topicId: topics[5].id, isCompleted: true, completionPercentage: 100, completedAt: new Date() },
      
      // Student 3 progress (completed all topics)
      ...topics.map(topic => ({
        userId: students[2].id,
        topicId: topic.id,
        isCompleted: true,
        completionPercentage: 100,
        completedAt: new Date(),
      })),
    ],
  });

  console.log('✓ Created user progress tracking');

  // Create quiz submission (student passed)
  await prisma.assessmentSubmission.create({
    data: {
      assessmentId: assessments[0].id,
      userId: students[0].id,
      status: 'PASSED',
      answers: {
        question_0: 'let has block scope, var has function scope',
        question_1: 'fetch',
        question_2: 'Hoisting is JavaScript behavior where variable and function declarations are moved to the top of their containing scope during compilation.',
      },
      score: 90,
      autoGraded: true,
      grade: 90,
      isPassed: true,
      attemptNumber: 1,
      submittedAt: new Date(),
    },
  });

  console.log('✓ Created assessment submissions');

  console.log('\n🎉 Professional database seeded successfully!');
  console.log('\n📊 Seed Summary:');
  console.log(`- Instructors: ${instructors.length} professional profiles`);
  console.log(`- Students: ${students.length} test accounts`);
  console.log(`- Categories: ${categories.length} comprehensive categories`);
  console.log(`- Courses: ${courses.length} professional courses`);
  console.log(`- Sections: ${sections.length} detailed curriculum sections`);
  console.log(`- Topics: ${topics.length} comprehensive learning topics`);
  console.log(`- Enrollments: ${enrollments.length} student enrollments`);
  console.log(`- Reviews: ${reviews.length} professional reviews`);
  console.log(`- Assessments: ${assessments.length} learning assessments`);

  console.log('\n🔗 API Endpoints for Testing:');
  console.log('GET /api/courses - List all courses');
  console.log('GET /api/courses/' + fullStackCourse.id + ' - Get course details');
  console.log('GET /api/courses/' + fullStackCourse.id + '/curriculum - Get full curriculum');
  console.log('GET /api/courses/' + fullStackCourse.id + '/overview - Get course overview');
  console.log('GET /api/courses/' + fullStackCourse.id + '/reviews - Get course reviews');
  console.log('PUT /api/courses/sections/' + sections[0].id + ' - Update section');
  console.log('PUT /api/courses/topics/' + topics[0].id + ' - Update topic');
  console.log('DELETE /api/courses/sections/' + sections[0].id + ' - Delete section');
  console.log('DELETE /api/courses/topics/' + topics[0].id + ' - Delete topic');
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });