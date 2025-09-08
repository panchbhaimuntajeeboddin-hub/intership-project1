import fs from 'fs';
import path from 'path';
import { storage } from '../storage';
import { InsertInternship } from '@shared/schema';

export class CSVProcessor {
  async loadInternshipsFromJSON(): Promise<void> {
    try {
      const jsonPath = path.join(process.cwd(), 'server', 'data', 'internships.json');
      
      if (!fs.existsSync(jsonPath)) {
        console.log('Internships JSON file not found, skipping data load');
        return;
      }

      const jsonData = fs.readFileSync(jsonPath, 'utf-8');
      const internshipsData = JSON.parse(jsonData);

      console.log(`Loading ${internshipsData.length} internships from JSON...`);

      for (const internshipData of internshipsData) {
        const internship: InsertInternship = {
          title: internshipData.title,
          company: internshipData.company,
          description: internshipData.description,
          requirements: internshipData.requirements || [],
          skills: internshipData.skills || [],
          location: internshipData.location,
          workMode: internshipData.workMode,
          duration: internshipData.duration,
          stipend: internshipData.stipend,
          category: internshipData.category,
          isActive: true,
          applicationDeadline: internshipData.applicationDeadline ? new Date(internshipData.applicationDeadline) : null,
        };

        await storage.createInternship(internship);
      }

      console.log('Successfully loaded internships from JSON');
    } catch (error) {
      console.error('Error loading internships from JSON:', error);
    }
  }

  async processCSVToJSON(csvFilePath: string, outputPath?: string): Promise<void> {
    // This method can be used to convert CSV files to JSON format
    // For now, we're using the pre-created JSON file
    console.log('CSV processing feature available for future CSV imports');
  }
}

export const csvProcessor = new CSVProcessor();
