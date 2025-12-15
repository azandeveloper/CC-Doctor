import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@buzzly.app' },
    update: {},
    create: {
      email: 'admin@buzzly.app',
      username: 'admin',
      displayName: 'Administrator',
      password: adminPassword,
      isVerified: true,
      isActive: true,
    },
  });

  // Create sample users
  const sampleUsers = [
    { email: 'user1@example.com', username: 'creator1', displayName: 'Creative Creator' },
    { email: 'user2@example.com', username: 'creator2', displayName: 'Video Maker' },
    { email: 'user3@example.com', username: 'creator3', displayName: 'Content Producer' },
  ];

  const users = [];
  for (const userData of sampleUsers) {
    const password = await bcrypt.hash('password123', 12);
    const user = await prisma.user.upsert({
      where: { email: userData.email },
      update: {},
      create: {
        ...userData,
        password,
        isVerified: true,
        isActive: true,
      },
    });
    users.push(user);
  }

  // Create sample videos
  const sampleVideos = [
    {
      title: 'Welcome to Buzzly',
      description: 'A quick introduction to our amazing video platform',
      duration: 120,
      fileSize: 1024000,
      mimeType: 'video/mp4',
      status: 'READY',
      videoUrl: 'https://example.com/video1.mp4',
      thumbnailUrl: 'https://example.com/thumb1.jpg',
      isPublic: true,
      creatorId: admin.id,
    },
    {
      title: 'How to Upload Videos',
      description: 'Learn how to upload and share your videos on Buzzly',
      duration: 300,
      fileSize: 2560000,
      mimeType: 'video/mp4',
      status: 'READY',
      videoUrl: 'https://example.com/video2.mp4',
      thumbnailUrl: 'https://example.com/thumb2.jpg',
      isPublic: true,
      creatorId: users[0].id,
    },
  ];

  for (const videoData of sampleVideos) {
    await prisma.video.upsert({
      where: { title: videoData.title },
      update: {},
      create: {
        ...videoData,
        tags: ['tutorial', 'getting-started'],
        viewCount: Math.floor(Math.random() * 1000),
        likeCount: Math.floor(Math.random() * 100),
        shareCount: Math.floor(Math.random() * 50),
      },
    });
  }

  // Create sample follows
  for (let i = 0; i < users.length; i++) {
    await prisma.follow.upsert({
      where: {
        followerId_followingId: {
          followerId: users[i].id,
          followingId: admin.id,
        },
      },
      update: {},
      create: {
        followerId: users[i].id,
        followingId: admin.id,
      },
    });
  }

  console.log('✅ Database seeding completed!');
  console.log(`Created admin user: ${admin.email}`);
  console.log(`Created ${users.length} sample users`);
  console.log(`Created ${sampleVideos.length} sample videos`);
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
