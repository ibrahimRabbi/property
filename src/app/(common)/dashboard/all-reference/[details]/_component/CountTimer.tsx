import { useEffect, useState } from "react";

// Helper function to calculate the remaining time
const calculateRemainingTime = (createdAt: string) => {
  // Convert the createdAt to a Date object
  const targetDate = new Date(createdAt);
  
  // Add 3 days to the createdAt date (3 days = 72 hours)
  targetDate.setHours(targetDate.getHours() + 72); // Adding 72 hours (3 days)
  
  // Get the current time
  const now = new Date();
  
  // Calculate the remaining time in milliseconds
  return Math.max(targetDate.getTime() - now.getTime(), 0); // If the countdown ends, return 0
};

const CountdownTimer = ({ createdAt}:{createdAt:string}) => {
  // Set the initial time left as the difference between now and the target (3 days from createdAt)
  const [timeLeft, setTimeLeft] = useState(calculateRemainingTime(createdAt));

  useEffect(() => {
    // If the time left is already 0, no need to run the timer
    if (timeLeft <= 0) return;

    // Set an interval to update the countdown every second (1000ms)
    const timer = setInterval(() => {
      setTimeLeft(calculateRemainingTime(createdAt)); // Update the time left
    }, 1000);

    // Cleanup the interval on component unmount or when timeLeft reaches 0
    return () => clearInterval(timer);
  }, [createdAt, timeLeft]);

  // If the countdown reaches 0, display a "Time's up!" message
  if (timeLeft <= 0) {
    return <div>Time's up!</div>;
  }

  // Convert timeLeft from milliseconds to hours, minutes, and seconds
  const hours = Math.floor(timeLeft / 3600000); // 1 hour = 3600000 ms
  const minutes = Math.floor((timeLeft % 3600000) / 60000); // 1 minute = 60000 ms
  const seconds = Math.floor((timeLeft % 60000) / 1000); // 1 second = 1000 ms

  return (
      <div className="text-red-500 text-lg">
        {hours.toString().padStart(2, "0")}:
        {minutes.toString().padStart(2, "0")}:
        {seconds.toString().padStart(2, "0")}
      </div>
  );
};

export default CountdownTimer;
