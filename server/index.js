const express = require('express');
const dotenv = require('dotenv')
dotenv.config()
const cors = require('cors');
const { Mongo } = require('./db/db');
const nodemailer = require('nodemailer')
const bcrypt = require('bcrypt')
const { signup, signin } = require('./middlewares/Validators');
const Usermodel = require('./models/Usermodel');
const Jobmodel = require('./models/Jobmodel')
const app = express();
const PORT = process.env.PORT || 2030;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

app.use(express.json());
app.use(cors());

Mongo();

app.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validate required fields
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check if user already exists
    const existingUser = await Usermodel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);


    const newUser = new Usermodel({
      name,
      email,
      password: hashedPassword,
    });

    // Save user to database
    const savedUser = await newUser.save();

    // Remove password from response
    const userResponse = {
      _id: savedUser._id,
      name: savedUser.name,
      email: savedUser.email,
      createdAt: savedUser.createdAt,
    };

    res.status(201).json(userResponse);
  } catch (error) {
    console.error("Error in signup:", error);
    res
      .status(500)
      .json({ message: "Error creating user", error: error.message });
  }
});


app.post('/Login', signin, async (req, res) => {
  const { email, password } = req.body;
  Usermodel.findOne({ email: email })
    .then(user => {
      if (user) {
        const password = bcrypt.compare(password, user.password)
        if (password) {
          const jwtToken = jwt.sign(
            {
              email: user.email, _id: user._id
            },
            process.env.JWT_SECRET_KEY,
            { expireIn: "24h" }
          )
          res.status(200).json({
            message: "sucess",
            jwtToken,
            email,
            name: user.name
          })
        }
        else {
          res.json("password is incorrected")
        }
      }
      else {
        res.json("User doesn't exist")
      }
    })
    .catch(err => { res.json(err) })
})


app.get("/api/jobs", async (req, res) => {
  try {
    const jobs = await Jobmodel.find().sort({ createdAt: -1 });
    res.status(200).json(jobs);
  } catch (error) {
    console.error("Error fetching jobs:", error);
    res
      .status(500)
      .json({ message: "Error fetching jobs", error: error.message });
  }
});



app.get("/api/jobs/:id", async (req, res) => {
  try {
    const job = await Jobmodel.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }
    res.status(200).json(job);
  } catch (error) {
    console.error("Error fetching job:", error);
    res
      .status(500)
      .json({ message: "Error fetching job", error: error.message });
  }
});



app.post("/api/jobs", async (req, res) => {
  try {
    const { title, company, location, salary, description } = req.body;

    
    if (!title || !company || !location || !type || !salary || !description) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newJob = new Jobmodel({
      title,
      company,
      location,
      salary,
      description,
    });

    const savedJob = await newJob.save();
    res.status(201).json(savedJob);
  } catch (error) {
    console.error("Error creating job:", error);
    res
      .status(500)
      .json({ message: "Error creating job", error: error.message });
  }
});



app.put("/api/jobs/:id", async (req, res) => {
  try {
    const { title, company, location, type, salary, description } = req.body;

    
    if (!title || !company || !location || !type || !salary || !description) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const updatedJob = await Jobmodel.findByIdAndUpdate(
      req.params.id,
      {
        title,
        company,
        location,
        type,
        salary,
        description,
        updatedAt: Date.now(),
      },
      { new: true }
    );

    if (!updatedJob) {
      return res.status(404).json({ message: "Job not found" });
    }

    res.status(200).json(updatedJob);
  } catch (error) {
    console.error("Error updating job:", error);
    res
      .status(500)
      .json({ message: "Error updating job", error: error.message });
  }
});



app.delete("/api/jobs/:id", async (req, res) => {
  try {
    const deletedJob = await Jobmodel.findByIdAndDelete(req.params.id);

    if (!deletedJob) {
      return res.status(404).json({ message: "Job not found" });
    }

    res.status(200).json({ message: "Job deleted successfully" });
  } catch (error) {
    console.error("Error deleting job:", error);
    res
      .status(500)
      .json({ message: "Error deleting job", error: error.message });
  }
});



app.get("/api/jobs/search/:query", async (req, res) => {
  try {
    const searchQuery = req.params.query;
    const jobs = await Jobmodel.find({
      $or: [
        { title: { $regex: searchQuery, $options: "i" } },
        { company: { $regex: searchQuery, $options: "i" } },
        { location: { $regex: searchQuery, $options: "i" } },
        { description: { $regex: searchQuery, $options: "i" } },
      ],
    }).sort({ createdAt: -1 });

    res.status(200).json(jobs);
  } catch (error) {
    console.error("Error searching jobs:", error);
    res
      .status(500)
      .json({ message: "Error searching jobs", error: error.message });
  }
});


const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});


app.post('/send-email', (req, res) => {
  const { name, email, msg } = req.body;

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: `Message from ${name} (${email})`,
    text: msg,
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error('Error sending email:', error);  // Log the error to the server
      return res.status(500).json({ message: 'Error sending email', error: error.message });
    }

    console.log('Email sent:', info);  // Log success information to the server
    res.status(200).json({ message: 'Email sent successfully' });
  });
});
