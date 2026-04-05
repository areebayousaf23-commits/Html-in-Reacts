import React from "react";

function RegisterForm() {
  return (
    <div className="form-container">
      <h1>Register</h1>

      <form>
        {/* Name */}
        <div>
          <label>First Name:</label>
          <input type="text" placeholder="John" />

          <label>Last Name:</label>
          <input type="text" placeholder="Smith" />
        </div>

        {/* Gender */}
        <div>
          <label>Male</label>
          <input type="radio" name="gender" />

          <label>Female</label>
          <input type="radio" name="gender" />

          <label>Other</label>
          <input type="radio" name="gender" />
        </div>

        {/* Email + Password */}
        <div>
          <label>Email:</label>
          <input type="email" placeholder="your email" />

          <label>Password:</label>
          <input type="password" placeholder="your password" />
        </div>

        {/* Birthday */}
        <div>
          <label>Birthday:</label>

          <select>
            <option>Month</option>
          </select>

          <select>
            <option>Day</option>
          </select>

          <select>
            <option>Year</option>
          </select>
        </div>

        {/* Terms */}
        <div>
          <label>I agree to the terms and conditions</label>
          <input type="checkbox" />
        </div>

        {/* Button */}
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default RegisterForm;