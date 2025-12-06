import mongoose, { Schema, Document } from 'mongoose';
import { JobPosting } from '@core/entities/JobPosting';

/**
 * JobPosting Mongoose document interface
 */
export interface IJobPostingDocument extends Document {
  title: string;
  description: string;
  url: string;
  baseSalary?: string;
  jobBenefits?: string;
  datePosted?: Date;
  educationRequirements?: string;
  employmentType?: string;
  experienceRequirements?: string;
  incentiveCompensation?: string;
  industry?: string;
  jobLocation?: {
    addressLocality: string;
    addressRegion: string;
  };
  occupationalCategory?: string;
  qualifications?: string;
  responsibilities?: string;
  salaryCurrency?: string;
  skills?: string;
  specialCommitments?: string;
  workHours?: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * JobPosting Mongoose schema
 */
const jobPostingSchema = new Schema<IJobPostingDocument>(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
    },
    url: {
      type: String,
      required: [true, 'URL is required'],
      trim: true,
      validate: {
        validator: (v: string) => {
          try {
            // eslint-disable-next-line no-new
            new URL(v);
            return true;
          } catch {
            return false;
          }
        },
        message: 'Invalid URL format',
      },
    },
    baseSalary: { type: String },
    jobBenefits: { type: String },
    datePosted: { type: Date },
    educationRequirements: { type: String },
    employmentType: { type: String },
    experienceRequirements: { type: String },
    incentiveCompensation: { type: String },
    industry: { type: String },
    jobLocation: {
      addressLocality: { type: String },
      addressRegion: { type: String },
    },
    occupationalCategory: { type: String },
    qualifications: { type: String },
    responsibilities: { type: String },
    salaryCurrency: { type: String },
    skills: { type: String },
    specialCommitments: { type: String },
    workHours: { type: String },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

/**
 * Indexes for efficient pagination
 */
jobPostingSchema.index({ createdAt: -1, _id: 1 });

/**
 * Convert Mongoose document to domain entity
 */
jobPostingSchema.methods.toEntity = function toEntity(): JobPosting {
  return JobPosting.create({
    id: this._id.toString(),
    title: this.title,
    description: this.description,
    url: this.url,
    createdAt: this.createdAt,
    updatedAt: this.updatedAt,
    baseSalary: this.baseSalary,
    jobBenefits: this.jobBenefits,
    datePosted: this.datePosted,
    educationRequirements: this.educationRequirements,
    employmentType: this.employmentType,
    experienceRequirements: this.experienceRequirements,
    incentiveCompensation: this.incentiveCompensation,
    industry: this.industry,
    jobLocation: this.jobLocation,
    occupationalCategory: this.occupationalCategory,
    qualifications: this.qualifications,
    responsibilities: this.responsibilities,
    salaryCurrency: this.salaryCurrency,
    skills: this.skills,
    specialCommitments: this.specialCommitments,
    workHours: this.workHours,
  });
};

/**
 * JobPosting model
 */
export const JobPostingModel = mongoose.model<IJobPostingDocument>(
  'JobPosting',
  jobPostingSchema,
);

