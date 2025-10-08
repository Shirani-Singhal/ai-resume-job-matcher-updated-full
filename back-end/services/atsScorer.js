class ATSScorer {
  calculateScore(resumeData, jobDescription, jobRequirements, jobSkills) {
    const scores = {
      skills: this.calculateSkillsScore(resumeData.skills, jobSkills),
      experience: this.calculateExperienceScore(resumeData.experience, jobDescription),
      education: this.calculateEducationScore(resumeData.education, jobDescription),
      keywords: this.calculateKeywordScore(resumeData.rawText, jobDescription, jobRequirements),
      certifications: this.calculateCertificationScore(resumeData.certifications, jobDescription),
      overall: 0
    };

    // Weighted average
    scores.overall = Math.round(
      (scores.skills * 0.35) +
      (scores.experience * 0.25) +
      (scores.education * 0.15) +
      (scores.keywords * 0.20) +
      (scores.certifications * 0.05)
    );

    return {
      score: Math.min(scores.overall, 100),
      categoryScores: scores,
      detailedAnalysis: this.generateDetailedAnalysis(resumeData, jobDescription, jobRequirements, jobSkills, scores)
    };
  }

  calculateSkillsScore(resumeSkills, jobSkills) {
    if (!jobSkills || jobSkills.length === 0) return 50;

    const allResumeSkills = [
      ...(resumeSkills.programming || []),
      ...(resumeSkills.frameworks || []),
      ...(resumeSkills.databases || []),
      ...(resumeSkills.tools || []),
      ...(resumeSkills.domains || [])
    ].map(skill => skill.toLowerCase());

    const jobSkillsLower = jobSkills.map(skill => skill.toLowerCase());
    
    const matchingSkills = jobSkillsLower.filter(jobSkill =>
      allResumeSkills.some(resumeSkill =>
        resumeSkill.includes(jobSkill) || jobSkill.includes(resumeSkill)
      )
    );

    const score = (matchingSkills.length / jobSkillsLower.length) * 100;
    return Math.min(score, 100);
  }

  calculateExperienceScore(resumeExperience, jobDescription) {
    const jobDescLower = jobDescription.toLowerCase();
    
    // Extract years from job description
    const yearMatch = jobDescLower.match(/(\d+)\s*(\+)?\s*(years?|yrs?)/i);
    const requiredYears = yearMatch ? parseInt(yearMatch[1]) : 0;

    // Calculate total experience from resume
    const totalExperience = this.calculateTotalExperience(resumeExperience);

    if (requiredYears === 0) return 70; // No specific requirement

    if (totalExperience >= requiredYears) {
      return 100;
    } else if (totalExperience >= requiredYears * 0.5) {
      return 70;
    } else {
      return 40;
    }
  }

  calculateTotalExperience(experience) {
    let totalYears = 0;
    
    experience.forEach(exp => {
      const yearMatch = exp.duration.match(/(\d+)\s*(years?|yrs?)/i);
      if (yearMatch) {
        totalYears += parseInt(yearMatch[1]);
      } else {
        // Estimate based on typical job durations
        totalYears += 2;
      }
    });

    return totalYears;
  }

  calculateEducationScore(resumeEducation, jobDescription) {
    const jobDescLower = jobDescription.toLowerCase();
    
    const educationKeywords = {
      'b.tech': ['b.tech', 'b.tech.', 'btech', 'bachelor of technology'],
      'm.tech': ['m.tech', 'm.tech.', 'mtech', 'master of technology'],
      'b.e.': ['b.e.', 'b e', 'bachelor of engineering'],
      'mba': ['mba', 'master of business administration'],
      'b.sc': ['b.sc', 'b sc', 'bachelor of science'],
      'b.com': ['b.com', 'b com', 'bachelor of commerce'],
      'phd': ['phd', 'ph.d', 'doctorate']
    };

    // Check if specific education is required
    let requiredEducation = null;
    Object.keys(educationKeywords).forEach(degree => {
      if (educationKeywords[degree].some(keyword => jobDescLower.includes(keyword))) {
        requiredEducation = degree;
      }
    });

    if (!requiredEducation) return 70; // No specific education requirement

    // Check if resume has the required education
    const hasRequiredEducation = resumeEducation.some(edu =>
      edu.degree.toLowerCase().includes(requiredEducation)
    );

    return hasRequiredEducation ? 100 : 30;
  }

  calculateKeywordScore(resumeText, jobDescription, jobRequirements) {
    if (!resumeText) return 50;

    const resumeWords = new Set(resumeText.toLowerCase().split(/\W+/));
    const jobText = jobDescription + ' ' + jobRequirements.join(' ');
    const jobWords = new Set(jobText.toLowerCase().split(/\W+/).filter(word => word.length > 3));

    const matchingKeywords = [...jobWords].filter(word => resumeWords.has(word));
    const score = (matchingKeywords.length / jobWords.size) * 100;

    return Math.min(score, 100);
  }

  calculateCertificationScore(certifications, jobDescription) {
    if (!certifications || certifications.length === 0) return 30;

    const jobDescLower = jobDescription.toLowerCase();
    const relevantCerts = certifications.filter(cert =>
      jobDescLower.includes(cert.toLowerCase().split(' ')[0]) // Basic matching
    );

    return Math.min((relevantCerts.length / Math.max(certifications.length, 1)) * 100, 100);
  }

  generateDetailedAnalysis(resumeData, jobDescription, jobRequirements, jobSkills, scores) {
    const analysis = {
      strengths: [],
      improvements: [],
      missingSkills: [],
      matchingSkills: [],
      keywordAnalysis: this.analyzeKeywords(resumeData.rawText, jobDescription, jobRequirements),
      skillGap: this.analyzeSkillGap(resumeData.skills, jobSkills),
      recommendations: []
    };

    // Generate strengths
    if (scores.skills >= 80) {
      analysis.strengths.push('Strong technical skills match with job requirements');
    }
    if (scores.experience >= 80) {
      analysis.strengths.push('Adequate experience for this role');
    }
    if (resumeData.certifications.length > 0) {
      analysis.strengths.push('Relevant certifications present');
    }

    // Generate improvements
    if (scores.skills < 60) {
      analysis.improvements.push('Add more relevant technical skills mentioned in job description');
    }
    if (scores.keywords < 60) {
      analysis.improvements.push('Include more keywords from job description');
    }
    if (resumeData.projects.length === 0) {
      analysis.improvements.push('Add project details to showcase practical experience');
    }

    // Skill gap analysis
    analysis.missingSkills = this.findMissingSkills(resumeData.skills, jobSkills);
    analysis.matchingSkills = this.findMatchingSkills(resumeData.skills, jobSkills);

    // Recommendations
    analysis.recommendations = this.generateRecommendations(analysis, scores);

    return analysis;
  }

  analyzeKeywords(resumeText, jobDescription, jobRequirements) {
    if (!resumeText) return { matching: [], missing: [] };

    const resumeWords = new Set(resumeText.toLowerCase().split(/\W+/));
    const jobText = jobDescription + ' ' + jobRequirements.join(' ');
    const jobKeywords = new Set(
      jobText.toLowerCase()
        .split(/\W+/)
        .filter(word => word.length > 4) // Only meaningful words
    );

    const matching = [...jobKeywords].filter(word => resumeWords.has(word));
    const missing = [...jobKeywords].filter(word => !resumeWords.has(word));

    return {
      matching: matching.slice(0, 10),
      missing: missing.slice(0, 10)
    };
  }

  analyzeSkillGap(resumeSkills, jobSkills) {
    if (!jobSkills) return {};

    const allResumeSkills = [
      ...(resumeSkills.programming || []),
      ...(resumeSkills.frameworks || []),
      ...(resumeSkills.databases || []),
      ...(resumeSkills.tools || []),
      ...(resumeSkills.domains || [])
    ].map(skill => skill.toLowerCase());

    const jobSkillsLower = jobSkills.map(skill => skill.toLowerCase());

    const gap = {};
    jobSkillsLower.forEach(skill => {
      const hasSkill = allResumeSkills.some(resumeSkill =>
        resumeSkill.includes(skill) || skill.includes(resumeSkill)
      );
      if (!hasSkill) {
        gap[skill] = 'Missing';
      }
    });

    return gap;
  }

  findMissingSkills(resumeSkills, jobSkills) {
    if (!jobSkills) return [];

    const allResumeSkills = [
      ...(resumeSkills.programming || []),
      ...(resumeSkills.frameworks || []),
      ...(resumeSkills.databases || []),
      ...(resumeSkills.tools || []),
      ...(resumeSkills.domains || [])
    ].map(skill => skill.toLowerCase());

    return jobSkills
      .map(skill => skill.toLowerCase())
      .filter(jobSkill => 
        !allResumeSkills.some(resumeSkill =>
          resumeSkill.includes(jobSkill) || jobSkill.includes(resumeSkill)
        )
      );
  }

  findMatchingSkills(resumeSkills, jobSkills) {
    if (!jobSkills) return [];

    const allResumeSkills = [
      ...(resumeSkills.programming || []),
      ...(resumeSkills.frameworks || []),
      ...(resumeSkills.databases || []),
      ...(resumeSkills.tools || []),
      ...(resumeSkills.domains || [])
    ].map(skill => skill.toLowerCase());

    return jobSkills
      .map(skill => skill.toLowerCase())
      .filter(jobSkill => 
        allResumeSkills.some(resumeSkill =>
          resumeSkill.includes(jobSkill) || jobSkill.includes(resumeSkill)
        )
      );
  }

  generateRecommendations(analysis, scores) {
    const recommendations = [];

    if (scores.skills < 70) {
      recommendations.push({
        category: 'Skills',
        suggestion: `Focus on learning: ${analysis.missingSkills.slice(0, 3).join(', ')}`,
        priority: 'High'
      });
    }

    if (scores.keywords < 60) {
      recommendations.push({
        category: 'Keywords',
        suggestion: 'Add more job-specific keywords from the description',
        priority: 'Medium'
      });
    }

    if (scores.experience < 50) {
      recommendations.push({
        category: 'Experience',
        suggestion: 'Highlight relevant projects and achievements',
        priority: 'High'
      });
    }

    if (analysis.missingSkills.length > 5) {
      recommendations.push({
        category: 'Skill Gap',
        suggestion: 'Consider taking online courses for missing technical skills',
        priority: 'High'
      });
    }

    return recommendations;
  }
}

module.exports = new ATSScorer();