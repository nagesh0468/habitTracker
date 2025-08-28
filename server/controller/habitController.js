const Habit = require('../databese/models/habitModel');


const createHabit = async (req, res) => {
  try {
    const { title, description, frequency, startDate, userId } = req.body;
    
    const newHabit = await Habit.create({
      title,
      description,
      frequency,
      startDate, 
      userId : req.user._id
    });

    return res.status(201).json({ habit: newHabit, message: "Habit created successfully" });
  } catch (error) {
    console.error("Error creating habit:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const getHabit = async (req, res) => {
   try {
       const getHobby = await Habit.find()
       
       res.status(200).json({
         status : "success",
         getHobby,
         message : "hobbies are fetched success"
       })

   } catch (error) {
       console.log("getting error", error)
       res.json({
        status : "error",
        message : "getting error"
       })
   }
}

const updateHabit = async (req, res) => {
   try {
        const { id } = req.params;
        const habit = await Habit.findByIdAndUpdate(id, req.body, { new: true });

        if (!habit) { 
          return res.status(404).json({ message: 'Habit not found' });
        }
        res.status(200).json({ habit, message: 'Habit updated successfully' });

   } catch (error) {
        console.error('Error updating habit:', error);
        return res.status(500).json({ message: 'Internal server error' });
   }
} 

const deleteHabit = async (req, res) => {
   try {  
        const { id } = req.params;
        const habit = await Habit.findByIdAndDelete(id);
  
        if (!habit) {
          return res.status(404).json({ message: 'Habit not found' });
        }
        res.status(200).json({ message: 'Habit deleted successfully' });
  
    } catch (error) {
        console.error('Error deleting habit:', error);  
        return res.status(500).json({ message: 'Internal server error' });
    }
}



module.exports = {
 createHabit,
 getHabit,
 updateHabit,
 deleteHabit
};