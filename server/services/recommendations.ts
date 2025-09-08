import { User, Internship } from "@shared/schema";

interface TFIDFVector {
  [term: string]: number;
}

export class RecommendationEngine {
  private internshipVectors: Map<string, TFIDFVector> = new Map();
  private vocabulary: Set<string> = new Set();
  private documentFrequency: Map<string, number> = new Map();

  preprocessText(text: string): string[] {
    return text.toLowerCase()
      .replace(/[^\w\s]/g, ' ')
      .split(/\s+/)
      .filter(word => word.length > 2);
  }

  buildVocabulary(internships: Internship[]): void {
    this.vocabulary.clear();
    this.documentFrequency.clear();

    // Build vocabulary from all internships
    for (const internship of internships) {
      const allText = [
        internship.title,
        internship.description || '',
        internship.company,
        ...(internship.skills || []),
        ...(internship.requirements || []),
        internship.category || ''
      ].join(' ');

      const words = this.preprocessText(allText);
      const uniqueWords = new Set(words);

      uniqueWords.forEach(word => {
        this.vocabulary.add(word);
        this.documentFrequency.set(word, (this.documentFrequency.get(word) || 0) + 1);
      });
    }
  }

  calculateTFIDF(text: string, totalDocuments: number): TFIDFVector {
    const words = this.preprocessText(text);
    const termFrequency: Map<string, number> = new Map();
    const vector: TFIDFVector = {};

    // Calculate term frequency
    words.forEach(word => {
      if (this.vocabulary.has(word)) {
        termFrequency.set(word, (termFrequency.get(word) || 0) + 1);
      }
    });

    // Calculate TF-IDF
    this.vocabulary.forEach(term => {
      const tf = termFrequency.get(term) || 0;
      const df = this.documentFrequency.get(term) || 1;
      const idf = Math.log(totalDocuments / df);
      vector[term] = tf * idf;
    });

    return vector;
  }

  cosineSimilarity(vector1: TFIDFVector, vector2: TFIDFVector): number {
    let dotProduct = 0;
    let norm1 = 0;
    let norm2 = 0;

    this.vocabulary.forEach(term => {
      const v1 = vector1[term] || 0;
      const v2 = vector2[term] || 0;
      
      dotProduct += v1 * v2;
      norm1 += v1 * v1;
      norm2 += v2 * v2;
    });

    if (norm1 === 0 || norm2 === 0) return 0;
    return dotProduct / (Math.sqrt(norm1) * Math.sqrt(norm2));
  }

  buildInternshipVectors(internships: Internship[]): void {
    this.buildVocabulary(internships);
    
    for (const internship of internships) {
      const allText = [
        internship.title,
        internship.description || '',
        internship.company,
        ...(internship.skills || []),
        ...(internship.requirements || []),
        internship.category || ''
      ].join(' ');

      const vector = this.calculateTFIDF(allText, internships.length);
      this.internshipVectors.set(internship.id, vector);
    }
  }

  getUserProfileText(user: User): string {
    return [
      user.major || '',
      user.skills || '',
      ...(user.interests || []),
      user.workMode || ''
    ].join(' ');
  }

  getRecommendations(user: User, internships: Internship[], limit: number = 6): Array<Internship & { matchScore: number }> {
    if (internships.length === 0) return [];

    // Build vectors if not already built
    if (this.internshipVectors.size === 0) {
      this.buildInternshipVectors(internships);
    }

    const userProfileText = this.getUserProfileText(user);
    const userVector = this.calculateTFIDF(userProfileText, internships.length);

    const scores: Array<{ internship: Internship; score: number }> = [];

    for (const internship of internships) {
      if (!internship.isActive) continue;

      const internshipVector = this.internshipVectors.get(internship.id);
      if (!internshipVector) continue;

      let similarity = this.cosineSimilarity(userVector, internshipVector);
      
      // Apply preference-based boosts
      if (user.workMode && internship.workMode === user.workMode) {
        similarity += 0.1; // 10% boost for matching work mode
      }

      // Boost for skill matches
      if (user.skills && internship.skills) {
        const userSkills = this.preprocessText(user.skills);
        const internshipSkills = internship.skills.map(skill => skill.toLowerCase());
        const skillMatches = userSkills.filter(skill => 
          internshipSkills.some(internshipSkill => internshipSkill.includes(skill))
        ).length;
        
        if (skillMatches > 0) {
          similarity += (skillMatches / Math.max(userSkills.length, internshipSkills.length)) * 0.2;
        }
      }

      // Boost for interest matches
      if (user.interests && user.interests.length > 0) {
        const userInterests = user.interests.map(interest => interest.toLowerCase());
        const internshipText = `${internship.title} ${internship.description} ${internship.category}`.toLowerCase();
        
        const interestMatches = userInterests.filter(interest => 
          internshipText.includes(interest)
        ).length;
        
        if (interestMatches > 0) {
          similarity += (interestMatches / user.interests.length) * 0.15;
        }
      }

      scores.push({ internship, score: similarity });
    }

    // Sort by score and return top recommendations
    scores.sort((a, b) => b.score - a.score);
    
    return scores.slice(0, limit).map(({ internship, score }) => ({
      ...internship,
      matchScore: Math.round(Math.min(score * 100, 100)) // Convert to percentage, cap at 100%
    }));
  }
}

export const recommendationEngine = new RecommendationEngine();
