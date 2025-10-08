const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  company: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  requirements: {
    type: [String],
    required: true
  },
  skills: {
    type: [String],
    required: true
  },
  location: {
    type: String,
    required: true,
    trim: true
  },
  salary: {
    min: {
      type: Number,
      min: 0
    },
    max: {
      type: Number,
      min: 0
    },
    currency: {
      type: String,
      default: 'INR'
    }
  },
  employmentType: {
    type: String,
    enum: ['Full-time', 'Part-time', 'Contract', 'Internship', 'Remote', 'Freelance'],
    default: 'Full-time'
  },
  experienceLevel: {
    type: String,
    enum: ['Fresher', '0-2 years', '2-5 years', '5-10 years', '10+ years'],
    default: 'Fresher'
  },
  category: {
    type: String,
    enum: [
      'IT & Software',
      'Engineering',
      'Marketing',
      'Sales',
      'Finance',
      'HR',
      'Operations',
      'Design',
      'Content Writing',
      'Data Science',
      'Healthcare',
      'Education',
      'Management',
      'Customer Service',
      'Other'
    ],
    required: true
  },
  education: {
    type: String,
    enum: [
      'Any Graduate',
      'B.Tech/B.E.',
      'MBA/PGDM',
      'B.Sc',
      'B.Com',
      'BA',
      'M.Tech',
      'MCA',
      'Diploma',
      'Ph.D',
      'Other'
    ],
    default: 'Any Graduate'
  },
  postedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  applications: [{
    candidate: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    resume: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Resume',
      required: true
    },
    score: {
      type: Number,
      min: 0,
      max: 100
    },
    status: {
      type: String,
      enum: ['Applied', 'Under Review', 'Shortlisted', 'Rejected', 'Accepted'],
      default: 'Applied'
    },
    appliedAt: {
      type: Date,
      default: Date.now
    }
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  deadline: {
    type: Date,
    validate: {
      validator: function(value) {
        return !value || value > new Date();
      },
      message: 'Deadline must be in the future'
    }
  },
  vacancy: {
    type: Number,
    min: 1,
    default: 1
  }
}, {
  timestamps: true
});

// Index for better query performance
jobSchema.index({ title: 'text', description: 'text', skills: 'text' });
jobSchema.index({ isActive: 1, deadline: 1 });
jobSchema.index({ 'applications.candidate': 1 });

module.exports = mongoose.model('Job', jobSchema);