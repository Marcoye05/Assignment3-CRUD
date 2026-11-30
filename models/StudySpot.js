// Schema defining each campus study spot document in MongoDB
const mongoose = require('mongoose');

const studySpotSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Study spot name is required'],
      trim: true
    },
    building: {
      type: String,
      required: [true, 'Building name is required'],
      trim: true
    },
    floorOrRoom: {
      type: String,
      required: [true, 'Floor or room number is required'],
      trim: true
    },
    noiseLevel: {
      type: String,
      enum: ['Silent', 'Quiet', 'Moderate', 'Group Friendly'],
      default: 'Quiet'
    },
    hasOutlets: {
      type: Boolean,
      default: true
    },
    seatingCapacity: {
      type: Number,
      min: 1,
      default: 20
    },
    notes: {
      type: String,
      trim: true,
      default: ''
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('StudySpot', studySpotSchema);