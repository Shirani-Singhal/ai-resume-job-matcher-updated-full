const pdf = require('pdf-parse');
const mammoth = require('mammoth');

class ResumeParser {
  async parsePDF(buffer) {
    try {
      const data = await pdf(buffer);
      return this.extractDetailedInformation(data.text);
    } catch (error) {
      throw new Error('PDF parsing failed: ' + error.message);
    }
  }

  async parseDOCX(buffer) {
    try {
      const result = await mammoth.extractRawText({ buffer });
      return this.extractDetailedInformation(result.value);
    } catch (error) {
      throw new Error('DOCX parsing failed: ' + error.message);
    }
  }

  extractDetailedInformation(text) {
    const lines = text.split('\n').filter(line => line.trim());
    
    // Enhanced extraction
    const personalInfo = this.extractPersonalInfo(text);
    const skills = this.extractSkills(text);
    const experience = this.extractExperience(text);
    const education = this.extractEducation(text);
    const certifications = this.extractCertifications(text);
    const projects = this.extractProjects(text);

    return {
      ...personalInfo,
      skills,
      experience,
      education,
      certifications,
      projects,
      summary: this.extractSummary(text),
      rawText: text.substring(0, 1000) // Store first 1000 chars for analysis
    };
  }

  extractPersonalInfo(text) {
    const email = text.match(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/)?.[0] || '';
    const phone = text.match(/(\+?(\d{1,3})?[-.\s]?)?(\(?\d{3}\)?[-.\s]?)?\d{3}[-.\s]?\d{4}/)?.[0] || '';
    
    // Extract name (first line usually)
    const lines = text.split('\n').filter(line => line.trim());
    const name = lines[0] && lines[0].length < 50 ? lines[0].trim() : '';

    // Extract location
    const locationMatch = text.match(/(\b\w+[\s\w]*),?\s*(Delhi|Mumbai|Bangalore|Chennai|Kolkata|Hyderabad|Pune|Gurgaon|Noida|India)\b/i);
    const location = locationMatch ? locationMatch[0] : '';

    return { name, email, phone, location };
  }

  extractSkills(text) {
    const skillCategories = {
      programming: [
        'javascript', 'python', 'java', 'c++', 'c#', 'php', 'ruby', 'go', 'swift', 'kotlin',
        'typescript', 'html', 'css', 'sql', 'r', 'matlab', 'scala', 'perl'
      ],
      frameworks: [
        'react', 'angular', 'vue', 'node.js', 'express', 'django', 'flask', 'spring', 'laravel',
        'ruby on rails', '.net', 'asp.net', 'jquery', 'bootstrap', 'tailwind'
      ],
      databases: [
        'mysql', 'postgresql', 'mongodb', 'redis', 'oracle', 'sql server', 'sqlite', 'cassandra'
      ],
      tools: [
        'git', 'docker', 'kubernetes', 'jenkins', 'aws', 'azure', 'gcp', 'firebase',
        'figma', 'photoshop', 'illustrator', 'jira', 'trello', 'slack'
      ],
      softSkills: [
        'communication', 'leadership', 'teamwork', 'problem solving', 'critical thinking',
        'time management', 'adaptability', 'creativity', 'analytical skills'
      ],
      domains: [
        'machine learning', 'artificial intelligence', 'data science', 'web development',
        'mobile development', 'devops', 'cloud computing', 'cybersecurity', 'ui/ux design',
        'project management', 'digital marketing', 'content writing', 'sales', 'customer service'
      ]
    };

    const extractedSkills = {
      programming: [],
      frameworks: [],
      databases: [],
      tools: [],
      softSkills: [],
      domains: []
    };

    const textLower = text.toLowerCase();

    // Extract skills by category
    Object.keys(skillCategories).forEach(category => {
      skillCategories[category].forEach(skill => {
        if (textLower.includes(skill.toLowerCase())) {
          extractedSkills[category].push(this.capitalizeFirstLetter(skill));
        }
      });
    });

    return extractedSkills;
  }

  extractExperience(text) {
    const experience = [];
    const lines = text.split('\n');
    
    // Look for experience section patterns
    const experienceKeywords = ['experience', 'work experience', 'employment', 'career'];
    let inExperienceSection = false;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].toLowerCase();
      
      // Check if we're entering experience section
      if (experienceKeywords.some(keyword => line.includes(keyword))) {
        inExperienceSection = true;
        continue;
      }

      if (inExperienceSection) {
        // Look for job title patterns
        const titleMatch = line.match(/(senior|junior|lead|manager|developer|engineer|analyst|specialist|consultant)/i);
        if (titleMatch && line.length < 100) {
          const durationMatch = lines[i+1]?.match(/(\w+\s*\d{4}\s*[-–]\s*\w+\s*\d{4}|\d{4}\s*[-–]\s*\d{4}|present|current)/i);
          
          experience.push({
            title: lines[i].trim(),
            company: lines[i+1]?.trim() || 'Not specified',
            duration: durationMatch ? durationMatch[0] : 'Not specified',
            description: lines[i+2]?.substring(0, 200) || ''
          });
        }
      }

      // Exit experience section if we hit education
      if (line.includes('education') || line.includes('qualification')) {
        break;
      }
    }

    // If no structured experience found, try to extract years
    if (experience.length === 0) {
      const yearMatch = text.match(/(\d+)\s*(years?|yrs?)/i);
      if (yearMatch) {
        experience.push({
          title: 'Professional Experience',
          company: 'Various',
          duration: `${yearMatch[1]} years`,
          description: 'Extracted from resume content'
        });
      }
    }

    return experience;
  }

  extractEducation(text) {
    const education = [];
    const lines = text.split('\n');
    
    const degreePatterns = [
      /b\.?tech/i, /b\.?e\.?/i, /bachelor/i, /b\.?sc/i, /b\.?com/i, /b\.?a/i,
      /m\.?tech/i, /m\.?e\.?/i, /master/i, /m\.?sc/i, /m\.?com/i, /m\.?a/i,
      /ph\.?d/i, /doctorate/i, /mba/i, /pgdm/i, /diploma/i
    ];

    const institutionPatterns = [
      /iit/i, /nit/i, /bits/i, /du/i, /university/i, /college/i, /institute/i
    ];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      
      degreePatterns.forEach(pattern => {
        if (pattern.test(line)) {
          const institution = this.findInstitution(lines, i, institutionPatterns);
          const year = this.extractYear(line + ' ' + (lines[i+1] || ''));
          
          education.push({
            degree: line.trim(),
            institution: institution || 'Not specified',
            year: year || 'Not specified',
            score: this.extractScore(line + ' ' + (lines[i+1] || ''))
          });
        }
      });
    }

    return education;
  }

  findInstitution(lines, startIndex, patterns) {
    for (let i = startIndex; i < Math.min(startIndex + 3, lines.length); i++) {
      if (patterns.some(pattern => pattern.test(lines[i]))) {
        return lines[i].trim();
      }
    }
    return null;
  }

  extractYear(text) {
    const yearMatch = text.match(/(20\d{2}|19\d{2})/);
    return yearMatch ? yearMatch[0] : null;
  }

  extractScore(text) {
    const cgpaMatch = text.match(/(\d+\.\d+)\s*(cgpa|CGPA)/i);
    if (cgpaMatch) return `${cgpaMatch[1]} CGPA`;

    const percentageMatch = text.match(/(\d+\.?\d*)%/);
    if (percentageMatch) return `${percentageMatch[1]}%`;

    return null;
  }

  extractCertifications(text) {
    const certifications = [];
    const certPatterns = [
      /aws certified/i, /google cloud/i, /azure/i, /pmp/i, /scrum/i, /six sigma/i,
      /java certification/i, /python certification/i, /machine learning/i,
      /data science/i, /cybersecurity/i, /ceh/i, /cissp/i
    ];

    const lines = text.split('\n');
    lines.forEach(line => {
      certPatterns.forEach(pattern => {
        if (pattern.test(line.toLowerCase())) {
          certifications.push(line.trim());
        }
      });
    });

    return certifications.slice(0, 5); // Return max 5 certifications
  }

  extractProjects(text) {
    const projects = [];
    const lines = text.split('\n');
    let inProjectSection = false;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].toLowerCase();
      
      if (line.includes('project') && !line.includes('manager')) {
        inProjectSection = true;
        continue;
      }

      if (inProjectSection && line.trim().length > 0) {
        if (line.length < 100 && !line.includes('•') && !line.includes('-')) {
          projects.push({
            title: lines[i].trim(),
            description: lines[i+1]?.substring(0, 150) || 'Project details'
          });
        }
      }

      if (line.includes('education') || line.includes('skill')) {
        break;
      }
    }

    return projects.slice(0, 3); // Return max 3 projects
  }

  extractSummary(text) {
    // Take first 200 characters as summary, but avoid contact info
    const lines = text.split('\n').filter(line => 
      line.trim().length > 20 && 
      !line.includes('@') && 
      !line.match(/(\+?(\d{1,3})?[-.\s]?)?(\(?\d{3}\)?[-.\s]?)?\d{3}[-.\s]?\d{4}/)
    );
    
    return lines[0]?.substring(0, 200) + '...' || 'Professional summary extracted from resume';
  }

  capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
  }
}

module.exports = new ResumeParser();