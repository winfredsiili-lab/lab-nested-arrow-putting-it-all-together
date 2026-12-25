


module.exports = {
  ...(typeof createLoginTracker !== 'undefined' && { createLoginTracker })
};

//we use let because the value will change everytime someone attempts to log in and zero because no attempts have been made yet.
//create an ouer function and initialize the password attempts counter

function createLoginTracker(userinfo){  
  let attemptCount = 0;
  const login = (passwordAttempt)=>{
    attemptCount++;

  if (attemptCount > 3){
    return "Account locked due to too many failed login attempts.";
  }

  if (passwordAttempt === userinfo.password){
    return "Login successful!";
  }

  return `Login failed. Attempt ${attemptCount} of 3.`;
  };

  return login;
}