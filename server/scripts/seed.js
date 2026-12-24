import 'dotenv/config';
import mongoose from 'mongoose';
import { PROJECTS } from '../../client/src/data/projects.js';
import { Project } from '../models/Project.js';
import dns from "node:dns";

// inside your connect function, just above mongoose.connect
dns.setServers(["8.8.8.8", "1.1.1.1"]);
console.log("DNS servers:", dns.getServers());
await mongoose.connect(process.env.MONGODB_URI);
async function seed() {
  const uri = process.env.MONGODB_URI?.trim();

  if (!uri || uri.includes('<username>') || uri.includes('<password>') || uri.includes('<cluster-url>')) {
    console.error('Error: Set a valid MONGODB_URI in server/.env before running the seed script.');
    process.exit(1);
  }

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 });
    console.log('Connected to MongoDB Atlas for seeding...');

    const operations = PROJECTS.map((item) => ({
      updateOne: {
        filter: { slug: item.id },
        update: {
          $set: {
            slug: item.id,
            title: item.title,
            context: item.context || '',
            summary: item.summary,
            highlights: item.highlights || [],
            tech: item.stack || [],
            githubUrl: item.repoUrl ?? null,
            liveUrl: item.demoUrl ?? null,
            image: item.image ?? null,
            order: item.order,
          },
        },
        upsert: true,
      },
    }));

    const result = await Project.bulkWrite(operations, { ordered: true });
    console.log(
      `Seed complete: ${result.upsertedCount} inserted, ${result.modifiedCount} updated, ${result.matchedCount} matched.`
    );
  } catch (error) {
    console.error('Seed failed:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();
