class AIMatcher {
  async generateJobRecommendations(resumeData, jobs) {
    try {
      // Simple matching algorithm without external API dependencies
      const recommendations = jobs.map(job => {
        const resumeSkills = resumeData.skills || [];
        const jobSkills = job.skills || [];
        
        // Calculate skill match
        const matchingSkills = jobSkills.filter(jobSkill =>
          resumeSkills.some(resumeSkill =>
            resumeSkill.toLowerCase().includes(jobSkill.toLowerCase()) ||
            jobSkill.toLowerCase().includes(resumeSkill.toLowerCase())
          )
        );

        const skillMatchScore = jobSkills.length > 0 
          ? (matchingSkills.length / jobSkills.length) * 100 
          : 0;

        // Calculate experience match (simplified)
        const experienceScore = resumeData.experience && resumeData.experience.length > 0 ? 80 : 40;

        // Overall confidence score
        const confidence = Math.round((skillMatchScore * 0.7) + (experienceScore * 0.3));

        return {
          jobId: job._id,
          matchReason: `Matches ${matchingSkills.length} out of ${jobSkills.length} required skills`,
          confidence: Math.min(confidence, 100),
          matchingSkills: matchingSkills.slice(0, 5)
        };
      }).filter(rec => rec.confidence > 40) // Only show relevant matches
        .sort((a, b) => b.confidence - a.confidence)
        .slice(0, 5); // Top 5 recommendations

      return { recommendations };
    } catch (error) {
      console.error('AI matching error:', error);
      return { recommendations: [] };
    }
  }

  async generateResumeSuggestions(resumeData, jobDescription) {
    // Simple suggestion generation
    const suggestions = [
      'Include more quantifiable achievements in your experience section',
      'Add relevant technical skills mentioned in the job description',
      'Ensure your resume includes keywords from the job requirements',
      'Highlight your most relevant projects and accomplishments',
      'Keep your resume concise and focused on the target role'
    ];

    return { suggestions };
  }
}

module.exports = new AIMatcher();