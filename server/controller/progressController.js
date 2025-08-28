const Progress = require('../databese/models/progressModel');

const createProgress = async (req, res) => {
   try {
    const { habitId, status, progressData } = req.body;

    // Check if already exists
    const existing = await Progress.findOne({
      habitId,
      progressData
    });

    if (existing) {
      return res
        .status(400)
        .json({ message: "Progress already marked for today!" });
    }

    // Create new progress
    const progress = await Progress.create({
      habitId,
      progressData,
      status,
    });

    res.status(201).json({ message: "Progress marked successfully", progress });
  } catch (error) {
    console.error("Error marking progress:", error);
    res.status(500).json({ message: "Error marking progress", error });

  }
}

const getHabitById = async (req, res) => {
    try {
          const { habitId } = req.params;
          const progressRecords = await Progress.find({ habitId });
          return res.status(200).json({ progress: progressRecords, message: "Progress records fetched successfully" });
    } catch (error) {
          console.error("Error fetching progress records:", error);
          return res.status(500).json({ message: "Internal server error" });
    }
  }

  const analysisProgress = async (req, res) => {
    try {
          const { habitId } = req.params;
          const progressRecords = await Progress.find({ habitId });
          const totalRecords = progressRecords.length;
          const completedCount = progressRecords.filter(record => record.status === 'Completed').length;
          const completionRate = totalRecords > 0 ? (completedCount / totalRecords) * 100 : 0;  
          return res.status(200).json({ 
            totalRecords, 
            completedCount, 
            completionRate: completionRate.toFixed(2) + '%' ,
            message: "Progress analysis fetched successfully" 
          });
    } catch (error) {
          console.error("Error analyzing progress records:", error);
          return res.status(500).json({ message: "Internal server error" });
    }
  }

  module.exports = { createProgress, getHabitById, analysisProgress };


