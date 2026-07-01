// Dashboard JS Script
document.addEventListener("DOMContentLoaded", () => {
  // Load user profile
  const userName = document.getElementById("userName");
  const userEmail = document.getElementById("userEmail");

  const userData = {
      name: "Enter Name",
      email: "gmail@example.com",
      profilePic: "IMG_20240924_082752.jpg"
  };

  userName.textContent = userData.name;
  userEmail.textContent = userData.email;
  document.querySelector(".profile-pic").src = userData.profilePic;

  // Internship Search
  const internships = [
      { company: "Google", role: "Software Engineer Intern", location: "Remote", stipend: "Paid", duration: "6 months", description: "Software development and maintenance." },
      { company: "Facebook", role: "Data Science Intern", location: "New York", stipend: "Paid", duration: "3 months", description: "Work on data modeling and analytics." },
      { company: "Amazon", role: "Cloud Developer Intern", location: "Seattle", stipend: "Paid", duration: "6 months", description: "Develop and optimize cloud solutions." },
      { company: "Apple", role: "Marketing Intern", location: "California", stipend: "Paid", duration: "6 months", description: "Assisting in brand campaigns and data analysis." },
      { company: "Microsoft", role: "Product Manager Intern", location: "Remote", stipend: "Paid", duration: "3 months", description: "Work on product development and management." },
      { company: "Tesla", role: "Engineering Intern", location: "California", stipend: "Paid", duration: "3 months", description: "Work on engineering projects for new products." },
      { company: "IBM", role: "AI Intern", location: "Remote", stipend: "Paid", duration: "6 months", description: "Assist in AI-related research and development." },
      { company: "Netflix", role: "Design Intern", location: "California", stipend: "Paid", duration: "3 months", description: "Assist in UI/UX design projects." },
      { company: "Spotify", role: "Web Developer Intern", location: "Stockholm", stipend: "Paid", duration: "3 months", description: "Work on website features and optimization." },
      { company: "Uber", role: "Data Analyst Intern", location: "San Francisco", stipend: "Paid", duration: "6 months", description: "Assist with data analysis for business growth." },
      { company: "Adobe", role: "Software Development Intern", location: "Remote", stipend: "Paid", duration: "3 months", description: "Assist with software development projects." },
      { company: "LinkedIn", role: "Recruitment Intern", location: "New York", stipend: "Paid", duration: "6 months", description: "Assist with recruitment and talent acquisition." },
      { company: "Twitter", role: "Operations Intern", location: "Remote", stipend: "Paid", duration: "3 months", description: "Support operational tasks across teams." },
      { company: "Snapchat", role: "Community Intern", location: "California", stipend: "Paid", duration: "3 months", description: "Assist in managing and growing online communities." },
      { company: "Stripe", role: "Business Intern", location: "San Francisco", stipend: "Paid", duration: "6 months", description: "Support business operations and strategy." },
      { company: "Square", role: "Financial Analyst Intern", location: "Remote", stipend: "Paid", duration: "3 months", description: "Support financial analysis and reporting." },
      { company: "Slack", role: "Product Design Intern", location: "California", stipend: "Paid", duration: "6 months", description: "Support product design initiatives for new features." },
      { company: "Zoom", role: "Technical Support Intern", location: "Remote", stipend: "Paid", duration: "3 months", description: "Assist with technical support for customers." },
      { company: "Spotify", role: "Software Engineering Intern", location: "Remote", stipend: "Paid", duration: "3 months", description: "Work on the backend services for Spotify." },
      { company: "Dropbox", role: "Business Intelligence Intern", location: "San Francisco", stipend: "Paid", duration: "6 months", description: "Support data-driven business decisions." }
  ];

  let savedInternships = []; // Array to store saved internships for auto-apply

  // Search functionality
  const searchBox = document.getElementById("searchBox");
  const internshipResults = document.getElementById("internshipResults");

  searchBox.addEventListener("input", () => {
      const query = searchBox.value.toLowerCase();
      internshipResults.innerHTML = "";  // Clear previous results

      if (query.length > 2) {
          const filtered = internships.filter(
              internship => internship.company.toLowerCase().includes(query) || internship.role.toLowerCase().includes(query)
          );

          if (filtered.length > 0) {
              filtered.forEach(i => {
                  const div = document.createElement("div");
                  div.className = "internship-card";
                  div.innerHTML = `<strong class="clickable-company">${i.company}</strong> - ${i.role}`;

                  div.addEventListener("click", () => {
                      document.getElementById("companyName").textContent = i.company;
                      document.getElementById("companyInfo").innerHTML = `
                          <strong>Role:</strong> ${i.role}<br>
                          <strong>Location:</strong> ${i.location}<br>
                          <strong>Duration:</strong> ${i.duration}<br>
                          <strong>Stipend:</strong> ${i.stipend}<br>
                          <strong>Description:</strong> ${i.description}`;
                      document.getElementById("companyModal").style.display = "block";

                      const existingButton = document.querySelector("#companyModal button");
                      if (existingButton) existingButton.remove();

                      const applyButton = document.createElement("button");
                      applyButton.textContent = "Apply Now";
                      applyButton.onclick = function () {
                          savedInternships.push(i);
                          alert(`${i.company} internship saved to your applications!`);
                      };
                      document.getElementById("companyModal").appendChild(applyButton);
                  });

                  internshipResults.appendChild(div);
              });
          } else {
              internshipResults.innerHTML = "<p>No internships found.</p>";
          }
      } else {
          internshipResults.innerHTML = "<p>Start typing to search internships...</p>";
      }
  });

  // Edit Profile Modal
  window.openEditProfile = function () {
      const modal = document.getElementById("editProfileModal");
      const modalName = document.getElementById("name");
      const modalEmail = document.getElementById("email");
      const modalPhone = document.getElementById("phone");
      const modalDob = document.getElementById("dob");

      modalName.value = userData.name;
      modalEmail.value = userData.email;

      modal.style.display = "block";

      const closeModal = document.getElementsByClassName("close")[0];
      closeModal.onclick = function () {
          modal.style.display = "none";
      };

      const saveButton = document.querySelector("#editProfileForm button");
      saveButton.onclick = function (event) {
          event.preventDefault();

          const newName = modalName.value;
          const newEmail = modalEmail.value;
          const newPhone = modalPhone.value;
          const newDob = modalDob.value;

          if (newName) userName.textContent = newName;
          if (newEmail) userEmail.textContent = newEmail;

          alert("Profile updated successfully!");
          modal.style.display = "none";
      };
  };

  // View Saved Internships
  const savedInternshipsList = document.getElementById("savedInternshipsList");
  const viewSavedButton = document.getElementById("viewSavedButton");
  viewSavedButton.addEventListener("click", () => {
      savedInternshipsList.innerHTML = "";
      if (savedInternships.length > 0) {
          savedInternships.forEach(internship => {
              const li = document.createElement("li");
              li.textContent = `${internship.company} - ${internship.role}`;
              savedInternshipsList.appendChild(li);
          });
      } else {
          savedInternshipsList.innerHTML = "<p>No saved internships.</p>";
      }
  });

  // Application Tracker
  const trackerTable = document.getElementById("trackerTable");
  const applications = [
      { company: "Google", role: "Web Developer", status: "Pending" },
      { company: "Amazon", role: "Cloud Intern", status: "Interview" },
      { company: "Infosys", role: "Backend Dev", status: "Rejected" }
  ];

  applications.forEach(app => {
      const row = document.createElement("tr");
      row.innerHTML = `
          <td>${app.company}</td>
          <td>${app.role}</td>
          <td>${app.status}</td>`;
      trackerTable.appendChild(row);
  });



// Sample data for Resume improvements and Cover Letter generation
const resumeImprovements = [
  `📄 Resume Improvement 
  Name: Aarav Mehta
  Role: Frontend Developer
  Skills: HTML, CSS, JavaScript, React
  Projects:
  - E-commerce Web App: Built a full-stack shopping site using React and Firebase.
  - Portfolio Website: Developed a responsive personal website showcasing my work.
  Experience:
  - Intern at WebTech (2023): Improved website performance by 30% via image optimization.
  Suggestions:
  ✔ Add quantifiable metrics to projects.
  ✔ Include tech stack under each project.
  ✔ Highlight UI/UX principles if applicable.`,
  
  `📄 Resume Improvement 
  Name: Sneha Roy
  Role: Data Analyst
  Skills: Excel, SQL, Python, Power BI
  Projects:
  - Sales Dashboard: Built a dynamic Power BI dashboard for regional sales.
  - Customer Retention Analysis: Used Python (Pandas, Matplotlib) to analyze trends.
  Experience:
  - Data Intern at AnalyticsHub
  Suggestions:
  ✔ Include tools used in each project.
  ✔ Emphasize business impact in bullet points.
  ✔ Add a section for certifications.`,
  
 `📄 Resume Improvement
Name: Rohan Patel
Role: Backend Developer
Skills: Node.js, Express, MongoDB, Redis
Projects:
- API for Blogging Platform: REST API with JWT Auth and MongoDB.
- Chat App: Real-time chat using WebSockets and Redis.
Experience:
- Intern at CodeBase Inc
Suggestions:
✔ Add documentation links to projects.
✔ List design patterns used.
✔ Mention response time or load tested numbers.`,

`📄 Resume Improvement 
Name: Ananya Sharma
Role: UI/UX Designer
Skills: Figma, Adobe XD, Wireframing, Prototyping
Projects:
- Travel App Redesign: Improved UX based on user feedback.
- Banking Dashboard: Created high-fidelity mockups for finance dashboard.
Experience:
- Design Intern at Creative Labs
Suggestions:
✔ Add link to portfolio.
✔ Include UX research techniques.
✔ Mention collaboration with developers.`,

`📄 Resume Improvement
Name: Kunal Verma
Role: Full Stack Developer
Skills: React, Node.js, PostgreSQL, Docker
Projects:
- Task Management SaaS: CRUD + JWT, hosted on Heroku.
- Blogging CMS: Used Sequelize ORM and SSR.
Experience:
- Web Intern at TechCrafters
Suggestions:
✔ Specify version control (Git/GitHub).
✔ Emphasize deployment & CI/CD.
✔ Separate frontend and backend skills.`,

`📄 Resume Improvement 
Name: Priya Nair
Role: Content Writer / Digital Marketer
Skills: SEO, Copywriting, Google Analytics, Canva
Projects:
- Travel Blog: Ranked top 10 in Google for "Budget Travel India".
- Email Campaigns: Improved CTR by 25% with A/B testing.
Experience:
- Content Intern at GrowthMedia
Suggestions:
✔ Include writing samples link.
✔ List KPIs or traffic data.
✔ Add certifications (HubSpot, SEMrush).`,

`📄 Resume Improvement 
Name: Ishaan Singh
Role: AI/ML Intern
Skills: Python, Scikit-Learn, TensorFlow, Jupyter
Projects:
- Sentiment Analysis: Built LSTM model with 80% accuracy.
- Stock Predictor: Time series forecast using ARIMA & XGBoost.
Experience:
- ML Intern at SmartTech AI
Suggestions:
✔ Mention datasets used.
✔ Show model evaluation metrics.
✔ Add link to GitHub repos.`,

`📄 Resume Improvement 
Name: Tanya Das
Role: HR & Operations
Skills: Recruitment, Excel, People Management, MS Office
Projects:
- Recruited 15+ interns via LinkedIn campaigns.
- Created an onboarding guide used by 50+ hires.
Experience:
- HR Intern at TalentSpace
Suggestions:
✔ Highlight people impact.
✔ Mention tools like ATS, HRMS.
✔ Include soft skills prominently.`,

`📄 Resume Improvement 
Name: Nikhil Reddy
Role: Mobile App Developer
Skills: Flutter, Dart, Firebase, REST APIs
Projects:
- Budget Tracker: Android & iOS app with real-time sync.
- Event Reminder App: Push notification & calendar integration.
Experience:
- Mobile Dev Intern at CodeLabs
Suggestions:
✔ Add app store links.
✔ Mention architecture (MVC, BLoC).
✔ Include device compatibility.`,

`📄 Resume Improvement 
Name: Aditi Jain
Role: Cybersecurity Analyst
Skills: Kali Linux, Wireshark, OWASP, Metasploit
Projects:
- Web App Pen Testing Report
- Vulnerability Scanner Tool using Python
Experience:
- Intern at InfoSec Labs
Suggestions:
✔ Mention CVE reports studied.
✔ Include tools used in detail.
✔ Add certifications (CEH, CompTIA Security+).`,

`📄 Resume Improvement 
Name: Rahul Tripathi
Role: Cloud Engineer
Skills: AWS, Azure, Terraform, CI/CD
Projects:
- Deployed scalable backend with autoscaling in AWS.
- Built CI/CD pipeline with GitHub Actions & Terraform.
Experience:
- Cloud Intern at DevOps Lab
Suggestions:
✔ Highlight infrastructure-as-code tools.
✔ Include cloud certifications.
✔ Use cloud-native terminology.`,

`📄 Resume Improvement 
Name: Shruti Rao
Role: Business Analyst
Skills: Jira, Tableau, SQL, Stakeholder Communication
Projects:
- Requirements analysis for e-commerce app.
- Built BI dashboards for product usage tracking.
Experience:
- Business Intern at AgileWorks
Suggestions:
✔ Showcase how you translated business needs to features.
✔ Add Agile/Scrum certifications.
✔ Emphasize communication skills.`,

`📄 Resume Improvement 
Name: Aman Joshi
Role: Robotics Engineer
Skills: ROS, C++, Python, OpenCV
Projects:
- Object-following robot using Raspberry Pi & camera.
- Simulation in Gazebo for warehouse navigation.
Experience:
- Intern at RoboticX
Suggestions:
✔ Include simulation environments.
✔ Add real-time system experience.
✔ Link project videos if available.`,

`📄 Resume Improvement 
Name: Mehak Kapoor
Role: Product Manager
Skills: Roadmapping, User Research, Agile, A/B Testing
Projects:
- Defined MVP for B2B SaaS app with 2K+ active users.
- Conducted 30+ user interviews for pain-point analysis.
Experience:
- PM Intern at StartupPro
Suggestions:
✔ Show product outcomes and user metrics.
✔ Highlight cross-functional collaboration.
✔ Add tools like Notion, ProductBoard.`,

`📄 Resume Improvement 
Name: Dev Sharma
Role: Technical Support / IT Helpdesk
Skills: Windows, Troubleshooting, Ticketing Systems
Projects:
- Reduced ticket resolution time by 40% at internship.
- Created a knowledge base used by 100+ team members.
Experience:
- IT Intern at InfoCore
Suggestions:
✔ Mention SLA achievements.
✔ Highlight customer satisfaction scores.
✔ Add certifications (CompTIA A+).`,

`📄 Resume Improvement 
Name: Riya Bansal
Role: Finance Analyst
Skills: Excel, Power BI, Financial Modeling, Tally
Projects:
- Forecasting P&L for startups using real data.
- Budgeting tools for client advisory.
Experience:
- Finance Intern at FinEdge
Suggestions:
✔ Include formulas or methods used.
✔ Add Excel project snapshots.
✔ Mention accuracy percentage or result.`,

`📄 Resume Improvement 
Name: Zeeshan Ali
Role: Blockchain Developer
Skills: Solidity, Ethereum, Smart Contracts, Web3.js
Projects:
- DeFi Wallet: Built using MetaMask and Solidity.
- NFT Marketplace: Smart contract deployment with IPFS.
Experience:
- Intern at BlockBase
Suggestions:
✔ Add audit tools used.
✔ Include contract address links.
✔ Emphasize gas optimization.`,

`📄 Resume Improvement 
Name: Sanya Mukherjee
Role: QA Tester
Skills: Selenium, JUnit, Manual & Automated Testing
Projects:
- Automated test scripts for shopping cart.
- Bug reporting and tracking in Jira.
Experience:
- QA Intern at TestFlow
Suggestions:
✔ Include test coverage statistics.
✔ Mention regression testing examples.
✔ Show real bugs found with screenshots.`,

`📄 Resume Improvement 
Name: Harshit Rana
Role: Marketing Analyst
Skills: SEO, Google Ads, SEM, A/B Testing
Projects:
- Optimized ad spend with 20% ROI increase.
- SEO campaign for SaaS landing page.
Experience:
- Intern at DigitalBuzz
Suggestions:
✔ Include campaign performance data.
✔ Mention tools (Ahrefs, Moz).
✔ Add creative strategy samples.`,

`📄 Resume Improvement 
Name: Neha Saxena
Role: Legal Intern
Skills: Legal Research, MS Word, Drafting, Communication
Projects:
- Assisted in contract review and drafting.
- Maintained case history database for law firm.
Experience:
- Legal Intern at Lex & Co.
Suggestions:
✔ Highlight communication with clients.
✔ Mention familiarity with case law databases.
✔ Add certifications or courses from Coursera/LinkedIn Learning.`

];

const coverLetterTemplates = [
`📜 Cover Letter Example 1:
Dear Hiring Manager,

I am writing to express my interest in the Frontend Developer position at [Company]. With a solid foundation in HTML, CSS, and JavaScript, as well as hands-on experience with React, I am excited about the opportunity to contribute to your team. 

In my previous role at [Previous Company], I developed a high-performing e-commerce platform that increased traffic by 25% in the first three months. I am eager to bring my technical skills and passion for web development to [Company] and collaborate with your innovative team.

I look forward to discussing how I can contribute to your ongoing success.

Sincerely, 
[Your Name]`,

`📜 Cover Letter Example 2:
Dear Hiring Team,

I am excited to apply for the Data Analyst position at [Company]. With experience in data analysis using SQL, Python, and Power BI, I have developed the analytical and problem-solving skills necessary to excel in this role. 

During my time at [Previous Company], I worked on projects that improved data visualization, ultimately increasing decision-making efficiency by 30%. I believe that my ability to communicate complex data insights will be an asset to [Company].

Thank you for considering my application. I look forward to the opportunity to discuss how I can contribute to your team's success.

Best regards,
[Your Name]`,

`📜 Cover Letter Example 3:
Dear [Hiring Manager's Name],

I am thrilled to apply for the role of UI/UX Designer at [Company]. With expertise in design tools like Figma and Adobe XD, and a passion for user-centered design, I am confident that I can help create beautiful and intuitive experiences for your users.

In my previous role at [Previous Company], I worked on a product redesign that led to a 40% increase in user engagement. I am excited to bring my design skills to [Company] and collaborate on creating seamless digital experiences.

Thank you for considering my application. I would love the opportunity to contribute to your design team.

Warm regards,
[Your Name]`,

  
  `📜 Cover Letter Example 4:
  Dear [Hiring Manager],
  
  I am excited to apply for the Marketing Specialist role at [Company]. With a background in digital marketing and campaign management, I believe I can contribute to your team. 
  
  In my previous role at [Previous Company], I managed a multi-channel campaign that resulted in a 15% increase in customer engagement. I would love the opportunity to bring my experience in digital marketing and passion for brand growth to [Company].
  
  Best regards,
  [Your Name]`,

  `📜 Cover Letter Example 5:
  Dear [Hiring Manager],
  
  As an experienced software engineer with a focus on backend technologies, I am thrilled to apply for the Backend Developer position at [Company]. I specialize in Node.js, Express, and MongoDB and am excited about the opportunity to join your development team.
  
  At [Previous Company], I developed and maintained APIs used by thousands of users daily. I am confident that my technical expertise and problem-solving skills will allow me to make a meaningful impact at [Company].
  
  Thank you for your time and consideration.
  
  Best regards, 
  [Your Name]`,

  `📜 Cover Letter Example 6:
  Dear [Hiring Manager],
  
  I am writing to express my interest in the Product Manager position at [Company]. With my experience in product development, market research, and cross-functional collaboration, I am confident in my ability to help [Company] drive its product strategy forward.
  
  I previously worked at [Previous Company] where I led a team in developing a product that generated over $1 million in revenue in its first year. I am excited about the opportunity to contribute to the growth and innovation at [Company].
  
  Best regards, 
  [Your Name]`,

  `📜 Cover Letter Example 7:
  Dear [Hiring Manager],
  
  I am excited to apply for the Data Scientist role at [Company]. With expertise in machine learning, statistical modeling, and data visualization, I am confident in my ability to uncover valuable insights and help drive business decisions.
  
  In my previous role at [Previous Company], I developed predictive models that improved decision-making accuracy by 25%. I would love the opportunity to contribute to [Company] with my analytical skills and passion for data science.
  
  Best regards,
  [Your Name]`,

  `📜 Cover Letter Example 8:
  Dear [Hiring Manager],
  
  I am applying for the HR Manager position at [Company] and would be thrilled to bring my experience in employee relations, recruitment, and team development to your company. I have a strong passion for cultivating positive company culture and building teams that thrive.
  
  In my previous role at [Previous Company], I led a successful initiative to reduce employee turnover by 15%. I am excited about the opportunity to contribute to [Company]'s continued success.
  
  Sincerely,
  [Your Name]`,

  `📜 Cover Letter Example 9:
  Dear [Hiring Manager],
  
  As a highly motivated software engineer with expertise in Java and cloud technologies, I am excited to apply for the Software Engineer position at [Company]. I have a strong foundation in object-oriented programming and have worked extensively with cloud platforms such as AWS and Azure.
  
  At [Previous Company], I developed scalable applications that improved system performance by 30%. I am confident that my technical skills and experience would be valuable to your team.
  
  Best regards, 
  [Your Name]`,

  `📜 Cover Letter Example 10:
  Dear [Hiring Manager],
  
  I am writing to express my interest in the UI/UX Designer role at [Company]. My experience in designing intuitive user interfaces and conducting user research makes me a great fit for this position.
  
  In my previous role at [Previous Company], I led design projects that resulted in improved customer satisfaction and a 20% increase in user engagement. I would love to bring my design skills to [Company] and contribute to creating seamless user experiences.
  
  Warm regards,
  [Your Name]`,

  `📜 Cover Letter Example 11:
  Dear [Hiring Manager],
  
  I am very interested in the Frontend Developer position at [Company]. I specialize in React, JavaScript, and front-end web technologies, and I am excited about the opportunity to work on user-focused web applications.
  
  At [Previous Company], I led a project to rebuild the company's website, improving its performance and reducing bounce rates by 25%. I believe my technical expertise and passion for clean, efficient code will allow me to contribute effectively at [Company].
  
  Best regards, 
  [Your Name]`,

  `📜 Cover Letter Example 12:
  Dear [Hiring Manager],
  
  As an experienced financial analyst, I am excited to apply for the Finance Analyst position at [Company]. I specialize in financial modeling, budgeting, and data analysis, and I am eager to apply my expertise to help [Company] achieve its financial goals.
  
  In my previous role at [Previous Company], I implemented new financial reporting processes that reduced errors by 15%. I am confident that my skills in finance will contribute to the growth and success of [Company].
  
  Best regards, 
  [Your Name]`,

  `📜 Cover Letter Example 13:
  Dear [Hiring Manager],
  
  I am excited to apply for the Marketing Manager role at [Company]. With my experience in content creation, campaign management, and brand development, I am confident I can contribute to your marketing team.
  
  During my time at [Previous Company], I led a social media campaign that increased customer acquisition by 30%. I would love the opportunity to bring my skills and creativity to [Company] and help drive brand awareness.
  
  Sincerely,
  [Your Name]`,

  `📜 Cover Letter Example 14:
  Dear [Hiring Manager],
  
  I am writing to apply for the Customer Support Specialist position at [Company]. I have a passion for helping customers and a proven track record in troubleshooting and resolving technical issues.
  
  At [Previous Company], I handled customer inquiries, achieving a satisfaction rate of over 90%. I am excited to contribute to [Company] and provide exceptional customer service.
  
  Sincerely,
  [Your Name]`,

  `📜 Cover Letter Example 15:
  Dear [Hiring Manager],
  
  I am applying for the Software Engineer position at [Company] and would be thrilled to contribute to your development team. My expertise in backend technologies and cloud platforms will enable me to make a meaningful impact.
  
  In my previous role at [Previous Company], I developed a microservice architecture that scaled efficiently to handle millions of requests. I would love to apply my skills in cloud technologies and system design to help [Company] achieve its goals.
  
  Warm regards,
  [Your Name]`,

  `📜 Cover Letter Example 16:
  Dear [Hiring Manager],
  
  I am writing to express my interest in the Operations Manager role at [Company]. With my experience in logistics, process optimization, and team leadership, I am confident in my ability to help streamline operations at [Company].
  
  In my previous role at [Previous Company], I improved delivery times by 20% and reduced costs by 15%. I look forward to the opportunity to contribute to your operations team.
  
  Best regards, 
  [Your Name]`,

  `📜 Cover Letter Example 17:
  Dear [Hiring Manager],
  
  As an experienced HR coordinator with expertise in employee benefits and recruitment, I am excited to apply for the HR Specialist position at [Company]. I am passionate about creating efficient processes and supporting teams.
  
  In my previous position at [Previous Company], I managed employee onboarding, which improved retention rates by 10%. I am confident that I can make a positive impact at [Company].
  
  Best regards,
  [Your Name]`,

  `📜 Cover Letter Example 18:
  Dear [Hiring Manager],
  
  I am applying for the Data Engineer position at [Company]. With a strong background in data pipelines, ETL processes, and cloud data solutions, I am confident in my ability to contribute to your team.
  
  At [Previous Company], I designed and implemented a data warehouse solution that improved data accessibility for business analysts by 40%. I would love the opportunity to bring my expertise to [Company].
  
  Best regards, 
  [Your Name]`,

  `📜 Cover Letter Example 19:
  Dear [Hiring Manager],
  
  I am excited to apply for the Cybersecurity Analyst position at [Company]. With experience in network security, threat analysis, and risk management, I am confident I can help protect your systems and data.
  
  At [Previous Company], I implemented security protocols that reduced security breaches by 20%. I look forward to the opportunity to bring my cybersecurity skills to [Company].
  
  Sincerely,
  [Your Name]`,

  `📜 Cover Letter Example 20:
  Dear [Hiring Manager],
  
  I am writing to apply for the Mobile App Developer position at [Company]. With a strong background in Android and iOS development, I am excited about the opportunity to contribute to your team and work on innovative mobile applications.
  
  At [Previous Company], I developed a mobile app that increased user engagement by 35%. I would love to bring my development skills to [Company] and work on cutting-edge mobile projects.
  
  Best regards,
  [Your Name]`,
  
  
];

// Function to suggest random resume improvement
function suggestResumeImprovements() {
const randomImprovement = resumeImprovements[Math.floor(Math.random() * resumeImprovements.length)];
document.getElementById('aiToolsOutput').textContent = `Resume Improvement Suggestion:\n\n${randomImprovement}`;
}

// Function to generate a random cover letter
function suggestCoverLetter() {
const randomCoverLetter = coverLetterTemplates[Math.floor(Math.random() * coverLetterTemplates.length)];
document.getElementById('aiToolsOutput').textContent = `Cover Letter Template:\n\n${randomCoverLetter}`;



}

// Ensure buttons are clickable by adding event listeners
document.getElementById('resumeButton').addEventListener('click', suggestResumeImprovements);
document.getElementById('coverLetterButton').addEventListener('click', suggestCoverLetter);
    


// interview preparation

const mockInterviews = [
  "1. Tell me about yourself.",
  "2. Walk me through your resume.",
  "3. Why do you want to work here?",
  "4. What are your strengths and weaknesses?",
  "5. Describe a challenging situation and how you handled it.",
  "6. Where do you see yourself in 5 years?",
  "7. Tell me about a time you failed and what you learned.",
  "8. How do you prioritize multiple tasks under pressure?",
  "9. What do you know about our company?",
  "10. Do you have any questions for us?",
  "11. Tell me about a project you worked on that you're proud of.",
  "12. How do you handle tight deadlines and high pressure?",
  "13. What is your approach to managing team conflicts?",
  "14. What tools and technologies have you worked with the most?",
  "15. Why did you choose this career path?",
  "16. How do you stay motivated during monotonous tasks?",
  "17. Can you describe a time when you had to think outside the box?",
  "18. How do you ensure effective communication within a team?",
  "19. Can you give an example of when you disagreed with a colleague and how you handled it?",
  "20. What excites you most about the position you're applying for?",
  "21. What is your approach to handling tight deadlines and multiple projects at the same time?",
"22. How would you handle a situation where a team member is not contributing enough to a project?",
"23. Can you describe a situation where you had to lead a project without the necessary resources?",
"24. How do you handle feedback from your team members or supervisors?",
"25. Tell us about a time when you had to make a tough decision with limited information. How did you handle it?",
"26. Explain the concept of polymorphism in object-oriented programming with an example.",
"27. How would you optimize the performance of a large-scale database?",
"28. Describe a situation where you had to balance the technical and non-technical aspects of a project.",
"29. How would you handle a bug in production that is affecting customers?",
"30. Describe a time when you had to work with a team across multiple time zones. How did you ensure effective collaboration?"
];

const interviewQuestions = [
  "1. What are your career goals?",
  "2. How do you stay updated in your field?",
  "3. Describe a time when you led a team.",
  "4. How do you handle constructive criticism?",
  "5. What motivates you to perform well?",
  "6. Give an example of how you managed conflict.",
  "7. What do you do when facing a tight deadline?",
  "8. How do you approach problem-solving?",
  "9. Describe your ideal work environment.",
  "10. Why should we hire you?",
  "11. How do you handle failure?",
"12. What would your previous employer say about you?",
"13. What is your greatest achievement in your career so far?",
"14. How do you approach learning new skills?",
"15. How do you prioritize your tasks and manage time?",
"16. Can you give an example of how you handled a difficult customer or client?",
"17. What are you most passionate about professionally?",
"18. Why do you want to leave your current job?",
"19. How do you handle changes in job responsibilities?",
"20. How would you deal with conflicting opinions in the workplace?",
"21. Tell me about a time when you had to resolve a conflict in your team. How did you handle it?",
"22. What is your greatest weakness, and how do you manage it in the workplace?",
"23. Explain a challenging project you worked on. What was your role, and what was the outcome?",
"24. How do you stay updated with industry trends and new technologies?",
"25. Describe a time when you had to deal with a difficult stakeholder or customer. How did you manage the situation?",
"26. How do you prioritize tasks when handling multiple responsibilities?",
"27. What motivates you to do your best work?",
"28. Tell us about a time when you had to adapt to a significant change at work. How did you handle it?",
"29. Describe a situation where you disagreed with a supervisor. How did you resolve the disagreement?",
"30. How do you approach problem-solving when faced with an unfamiliar issue?"
];

const codingRounds = [
  "1. Write a function to reverse a string.",
  "2. Find the largest element in an array.",
  "3. Implement a basic calculator using functions.",
  "4. Check if a string is a palindrome.",
  "5. Write a function for binary search.",
  "6. Implement a queue using two stacks.",
  "7. Solve the Two Sum problem.",
  "8. Find the missing number in a series.",
  "9. Check if two strings are anagrams.",
  "10. Write a program to print Fibonacci series up to n.",
  "11. Write a function to check if a number is a prime.",
  "12. Implement an algorithm to merge two sorted arrays.",
  "13. Write a function that finds the nth Fibonacci number.",
  "14. Create a function to find the factorial of a number.",
  "15. Write a program to find the intersection of two arrays.",
  "16. Implement an algorithm to check if a string is an anagram of another string.",
  "17. Create a function to find the longest substring without repeating characters.",
  "18. Solve the problem of rotating an array by k positions.",
  "19. Write a function that checks if a string is a valid palindrome.",
  "20. Implement a function to find the second largest element in an array.",
  "21. Given a binary tree, write a function to find the maximum depth of the tree.",
  "22. Given an array of integers, find the two numbers that add up to a specific target sum.",
  "23. Implement an algorithm to find the longest common subsequence of two strings.",
  "24. Write a program to solve the N-Queens problem.",
  "25. Implement a function to find the first non-repeating character in a string.",
  "26. Write a program to find all permutations of a string.",
  "27. Implement a function to find all subsets of a set of numbers (power set).",
  "28. Solve the problem of finding the longest increasing subsequence in an array.",
  "29. Given an array of integers, implement an algorithm to find the maximum product of any three numbers.",
  "30. Write a program to detect a cycle in a directed graph.",
  "31. Implement a function to perform a depth-first search (DFS) in a graph.",
  "32. Given a string, implement an algorithm to reverse words in the string without reversing the individual words.",
  "33. Implement a program to find the intersection of two linked lists.",
  "34. Write a function to find the lowest common ancestor of two nodes in a binary search tree.",
  "35. Given a matrix, write a program to rotate the matrix by 90 degrees.",
  "36. Implement a function to find the longest substring with at most two distinct characters.",
  "37. Write a program to solve the Knapsack problem using dynamic programming.",
  "38. Implement an algorithm to merge k sorted linked lists.",
  "39. Write a program to count the number of islands in a 2D matrix.",
  "40. Given a list of intervals, write a program to merge overlapping intervals."

];

function showData(data) {
  document.getElementById("interviewOutput").textContent = data.join("\n");
}

document.getElementById("mockBtn").addEventListener("click", () => showData(mockInterviews));
document.getElementById("questionsBtn").addEventListener("click", () => showData(interviewQuestions));
document.getElementById("codingBtn").addEventListener("click", () => showData(codingRounds));


                           
    
 
  // Chat with Mentor
  document.getElementById("chatInput")?.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
          const msg = e.target.value;
          if (msg.trim() !== "") {
              const chatBox = document.getElementById("chatBox");
              const message = document.createElement("p");
              message.textContent = `You: ${msg}`;
              chatBox.appendChild(message);
              e.target.value = "";
              setTimeout(() => {
                  const reply = document.createElement("p");
                  reply.textContent = "Mentor: Thanks for your message!";
                  chatBox.appendChild(reply);
              }, 1000);
          }
      }
  });

  document.getElementById("darkModeToggle").addEventListener("click", function () {
      document.body.classList.toggle("dark-mode");
    });
    

  // Auto apply
  const companies = [
      "Google", "Microsoft", "Amazon", "Meta", "Apple", "Netflix", "Adobe", "Salesforce", "Oracle", "SAP",
      "Tesla", "Intel", "NVIDIA", "IBM", "Accenture", "Capgemini", "Wipro", "TCS", "Infosys", "HCL",
      "Paytm", "Flipkart", "Zomato", "Swiggy", "OLA", "Uber", "LinkedIn", "Twitter", "Spotify", "Airbnb",
      "Zoom", "Dropbox", "Slack", "GitHub", "Atlassian", "Freshworks", "Byju’s", "Unacademy", "Razorpay", "CRED",
      "OYO", "MakeMyTrip", "Dream11", "PhonePe", "Jio", "Nykaa", "Meesho", "Lenskart", "Boat", "Zepto"
    ];
    
    function getRandomCompanies(count = 5) {
      const shuffled = [...companies].sort(() => 0.5 - Math.random());
      return shuffled.slice(0, count);
    }
    
    document.getElementById("startAutoApply").addEventListener("click", () => {
      const appliedCompanies = getRandomCompanies(5);
      document.getElementById("autoApplyStatus").innerText = "✅ Successfully applied to 5 companies!";
      
      const list = document.getElementById("companyList");
      list.innerHTML = appliedCompanies.map(c => `<li>${c}</li>`).join('');
    });
    

  // Recently Added Features Interactivity
  const featureActions = {
      "Generate Resume": () => generateResume(),
      "Cover Letter Builder": () => generateCoverLetter(),
      "Track Applications": () => document.getElementById("trackerTable")?.scrollIntoView({ behavior: "smooth" }),
      "Auto Apply": () => startAutoApply(),
      "New Internship Alerts": () => alert("Feature coming soon: Set alerts for matching internships."),
      "One-click Apply": () => alert("Apply to multiple internships with one click - coming soon!")
  };

  const featuresContainer = document.getElementById("recentFeatures");
  if (featuresContainer) {
      featuresContainer.querySelectorAll(".feature-card").forEach(card => {
          card.addEventListener("click", () => {
              const title = card.getAttribute("data-feature");
              if (featureActions[title]) {
                  featureActions[title]();
              } else {
                  alert(`Feature \"${title}\" not linked yet.`);
              }
          });
      });
  }
});

// Super Enhanced Resume Generator
const resumeSamples = [
  `Rahul Mehta
  Full Stack Developer | Node.js, React, MongoDB
  - Built 5+ MERN stack apps with RESTful APIs
  - Improved API response time by 40%
  - B.Tech in IT, SRM University
  - AWS Certified Developer – Associate`,
  
    `Ananya Reddy
  UX/UI Designer | Figma, Adobe XD, HTML/CSS
  - Redesigned travel app UI, boosted user retention by 25%
  - Created over 30 wireframes and prototypes
  - B.Des. in Communication Design
  - Certified UX Designer – Google UX Design`,
  
    `Mohammed Arif
  Backend Developer | Python, Django, PostgreSQL
  - Built scalable APIs for e-commerce platforms
  - Handled 100k+ concurrent requests
  - M.Tech in Computer Applications
  - Django Professional Certificate – Coursera`,
  
    `Sanya Verma
  AI/ML Engineer | Python, TensorFlow, Sklearn
  - Created ML model with 92% accuracy for churn prediction
  - Deployed model on AWS Lambda
  - B.E. in Computer Science, PES University
  - IBM AI Engineering Certification`,
  
    `Yash Jain
  Mobile App Developer | Flutter, Dart, Firebase
  - Deployed 3 cross-platform apps to Play Store
  - Integrated push notifications and real-time DB
  - B.Tech in ECE, Manipal University
  - Flutter Developer Certified`,
  
    `Ishita Roy
  Digital Marketing Specialist | SEO, Google Ads, Analytics
  - Managed campaigns for 10+ clients, CTR increased by 35%
  - Google Ads & HubSpot Certified
  - MBA in Marketing, NMIMS`,
  
    `Aditya Kapoor
  Cloud Engineer | AWS, Docker, Jenkins
  - Migrated monolith to microservices on AWS
  - Set up CI/CD pipeline with Jenkins & Docker
  - B.Tech in IT, VIT
  - AWS Solutions Architect – Associate`,
  
    `Mehak Singh
  Content Writer | SEO, Blogging, Copywriting
  - Published 200+ articles across 5 domains
  - Grew organic traffic by 50%
  - B.A. in English, DU
  - HubSpot Content Marketing Certified`,
  
    `Nikhil Rana
  Cybersecurity Analyst | Kali Linux, Burp Suite, Wireshark
  - Performed penetration testing for startups
  - Found and patched 15+ critical vulnerabilities
  - B.Tech in CS, Amity University
  - CEH Certified`,
  
    `Aisha Khan
  HR Associate | Recruitment, ATS, Payroll
  - Recruited 100+ candidates across tech roles
  - Streamlined onboarding for 3 startups
  - MBA in HR, Symbiosis
  - Certified HR Professional`,
  
    `Vivek Thakur
  DevOps Engineer | Kubernetes, Ansible, Git
  - Automated deployment pipelines using Helm & Jenkins
  - Maintained 99.9% uptime on production clusters
  - B.Tech in CS, IIIT Delhi
  - CKA Certified`,
  
    `Kritika Joshi
  Business Analyst | SQL, Power BI, Tableau
  - Identified key KPIs, led to 15% ops cost reduction
  - Created dashboards used by 4 departments
  - BBA in Analytics, Christ University
  - Google Business Analytics Certified`,
  
    `Rohan Desai
  Frontend Developer | Vue.js, Tailwind CSS, JS
  - Developed modular components for SaaS product
  - Achieved Lighthouse score of 98
  - B.Tech in CSE, LPU
  - JavaScript Developer – HackerRank`,
  
    `Tanvi Malhotra
  Operations Manager | CRM, Excel, SAP
  - Handled logistics for 3+ regions, reduced delivery time
  - Trained and managed a team of 12
  - MBA in Operations, IIM Indore`,
  
    `Anshul Batra
  Product Manager | Agile, Scrum, Jira
  - Launched fintech product with 25K+ users in 3 months
  - Conducted 40+ user interviews for market fit
  - B.Tech + MBA, IIT Bombay
  - Certified Scrum Product Owner (CSPO)`,
  
    `Deepika Rawat
  Graphic Designer | Photoshop, Illustrator, Canva
  - Designed branding for 15+ startups
  - Specialized in logo and social media design
  - BFA, NIFT
  - Adobe Certified Expert (ACE)`,
  
    `Aarav Nair
  Finance Intern | Tally, Excel, QuickBooks
  - Created expense reports, saved 5% on tax planning
  - Assisted with audits and bookkeeping
  - B.Com, St. Xavier’s College
  - Certified Tally Expert`,
  
    `Simran Dey
  Sales Intern | CRM, Lead Generation, Email Marketing
  - Generated 500+ leads, converted 20% into clients
  - Designed email drip campaigns using Mailchimp
  - MBA in Sales & Marketing, BIMTECH`,
  
    `Rajat Sinha
  App Developer | Kotlin, Android Studio, Firebase
  - Built social app with 10K downloads
  - Implemented chat and login features
  - B.Tech, Chandigarh University
  - Android Developer – Google`,
  
    `Divya Choudhary
  Machine Learning Intern | Python, Numpy, Pandas
  - Built sentiment analysis model with 88% accuracy
  - Worked on image classification for skin disease
  - B.Tech AI/ML, Amrita University
  - Microsoft AI-900 Certified`


  // Add more as needed...

];

const coverLetterTemplates = [
  `Dear Hiring Manager,
I'm thrilled to apply for the Frontend Developer position at your company. With strong skills in HTML, CSS, and React, I’ve built multiple engaging and accessible web interfaces. I look forward to contributing my passion for UI/UX to your team.
Sincerely,
John Doe`,

  `Dear Recruiter,
As a Data Analyst with expertise in Python and SQL, I am confident in my ability to extract insights and deliver impactful visualizations. I would love the opportunity to bring my analytical mindset to your organization.
Best regards,
Priya Sharma`,

`Dear Hiring Manager,
I'm thrilled to apply for the Frontend Developer position at your company. With strong skills in HTML, CSS, and React, I’ve built multiple engaging and accessible web interfaces. I look forward to contributing my passion for UI/UX to your team.
Sincerely,
John Doe`,

  `Dear Recruiter,
As a Data Analyst with expertise in Python and SQL, I am confident in my ability to extract insights and deliver impactful visualizations. I would love the opportunity to bring my analytical mindset to your organization.
Best regards,
Priya Sharma`,

  `Dear Team,
I am writing to express my interest in the role of Full Stack Developer. I bring hands-on experience with Node.js, MongoDB, and React. I thrive in agile environments and have successfully delivered scalable applications. I look forward to contributing to your tech team.
Regards,
Rahul Mehta`,

  `Dear Hiring Team,
With a passion for clean and user-centric design, I’m excited to apply for the UX Designer position. I specialize in prototyping and wireframing using Figma and Adobe XD. I would be honored to design solutions that make a real difference.
Sincerely,
Ananya Reddy`,

  `Dear Sir/Madam,
I am interested in the Backend Developer position at your organization. With experience in Django and PostgreSQL, I have built robust and secure systems. I’d welcome the chance to apply my backend knowledge to your fast-paced environment.
Regards,
Mohammed Arif`,

  `Dear Hiring Manager,
As a Flutter developer, I’ve created several apps across Android and iOS. From UI design to Firebase integration, I can build and deploy polished cross-platform apps. I would love to bring that expertise to your development team.
Sincerely,
Yash Jain`,

  `Dear Recruiter,
As a certified Digital Marketer with experience managing ad campaigns and improving SEO, I’d be a great fit for your marketing team. I’ve helped brands increase reach by 40% and would love to apply these skills at your firm.
Warm regards,
Ishita Roy`,

  `Dear HR Team,
I am writing to apply for the Cloud Engineer role. I have deployed scalable microservices on AWS and automated CI/CD workflows using Jenkins. I’m excited to contribute to your cloud-first strategy.
Sincerely,
Aditya Kapoor`,

  `Dear Hiring Manager,
I am a highly motivated individual looking for a Product Manager role. I’ve led cross-functional teams and launched successful B2C products. I’d be thrilled to help shape the roadmap of your innovative solutions.
Thank you,
Anshul Batra`,

  `Dear Recruiter,
I am interested in joining your organization as a Graphic Designer. My experience includes designing social media creatives, brochures, and branding kits. I’m confident my creativity will add value to your team.
Best regards,
Deepika Rawat`,

  `Dear Hiring Team,
As a DevOps Engineer with expertise in Kubernetes and Docker, I have managed production clusters and streamlined deployment. I look forward to enhancing your software delivery pipeline.
Sincerely,
Vivek Thakur`,

  `Dear HR,
With a background in HR operations and talent acquisition, I have successfully recruited for both tech and non-tech roles. I would love to contribute to your growing team and HR initiatives.
Regards,
Aisha Khan`,

  `Dear Recruiter,
I am writing to express my interest in the AI/ML Intern role. I’ve built models in Python using TensorFlow and deployed ML solutions in real-world scenarios. I’d be thrilled to learn and contribute to your AI projects.
Warm regards,
Simran Dey`,

  `Dear Hiring Manager,
As an Android Developer skilled in Kotlin and Firebase, I’ve published apps with real-time features and intuitive design. I am excited to join your team and create apps users love.
Sincerely,
Rajat Sinha`,

  `Dear Recruiter,
With strong knowledge of business analysis, KPIs, and dashboard tools like Tableau, I can help drive data-driven decisions in your firm. I’m excited to apply for the Business Analyst role and deliver value from day one.
Best regards,
Kritika Joshi`

  // Add more as needed...
];

function generateResume() {
  const title = document.getElementById("generatedTitle");
  const content = document.getElementById("generatedContent");
  const random = resumeSamples[Math.floor(Math.random() * resumeSamples.length)];
  title.textContent = "Generated Resume";
  content.textContent = random;
}

function generateCoverLetter() {
  const title = document.getElementById("generatedTitle");
  const content = document.getElementById("generatedContent");
  const random = coverLetterTemplates[Math.floor(Math.random() * coverLetterTemplates.length)];
  title.textContent = "Generated Cover Letter";
  content.textContent = random;
}

//
function sendMessage() {
  const input = document.getElementById("chatInput");
  const message = input.value.trim();
  const chatBox = document.getElementById("chatBox");

  if (!message) return;

  // User message
  const userMsg = document.createElement("div");
  userMsg.className = "user-msg";
  userMsg.textContent = "You: " + message;
  chatBox.appendChild(userMsg);

  input.value = "";
  chatBox.scrollTop = chatBox.scrollHeight;

  // Simulate mentor bot response
  setTimeout(() => {
    const mentorMsg = document.createElement("div");
    mentorMsg.className = "mentor-msg";
    mentorMsg.textContent = "Mentor: " + getMentorResponse(message);
    chatBox.appendChild(mentorMsg);
    chatBox.scrollTop = chatBox.scrollHeight;
  }, 800);
}

function getMentorResponse(msg) {
  const lower = msg.toLowerCase();

  const responses = {
    resume: [
      "Tailor your resume for each role you apply for.",
      "Focus on achievements, not just responsibilities.",
      "Include relevant projects that show your skills.",
    ],
    coverLetter: [
      "Write with enthusiasm for the role you're applying for.",
      "Explain how your background aligns with the company’s goals.",
      "Use specific examples to make your letter memorable.",
    ],
    interview: [
      "Practice using the STAR method for behavioral questions.",
      "Research the company’s mission and recent work.",
      "Always prepare questions to ask the interviewer!",
    ],
    tips: [
      "Stay consistent and organized when applying.",
      "Track your applications and follow up politely.",
      "Projects and internships speak louder than certificates.",
    ],
    apply: [
      "Personalized applications always have a better success rate.",
      "Quality > quantity. Apply smart, not just fast.",
      "Set up alerts and apply early to new listings.",
    ],
    default: [
      "Great question! Can you elaborate a bit more?",
      "I'm here to help! Try asking about resume, interviews, or cover letters.",
      "Let me know what area you're struggling with.",
    ]
  };

  // Check for topic keywords
  if (lower.includes("resume")) {
    return randomFromArray(responses.resume);
  } else if (lower.includes("cover letter")) {
    return randomFromArray(responses.coverLetter);
  } else if (lower.includes("interview")) {
    return randomFromArray(responses.interview);
  } else if (lower.includes("tips")) {
    return randomFromArray(responses.tips);
  } else if (lower.includes("apply")) {
    return randomFromArray(responses.apply);
  } else {
    return randomFromArray(responses.default);
  }
}

function randomFromArray(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}





async function sendMessage() {
  const input = document.getElementById("chatInput");
  const message = input.value.trim();

  if (!message) return;

  const chatBox = document.getElementById("chatBox");

  // Append user's message
  const userMessage = document.createElement("div");
  userMessage.className = "user-message";
  userMessage.textContent = "You: " + message;
  chatBox.appendChild(userMessage);

  input.value = "";

  // Show typing indicator
  const typingIndicator = document.createElement("div");
  typingIndicator.className = "mentor-typing";
  typingIndicator.textContent = "Mentor is typing...";
  chatBox.appendChild(typingIndicator);
  chatBox.scrollTop = chatBox.scrollHeight;

  // Fetch AI response (using OpenAI API or a mock)
  try {
    const response = await getMentorReply(message);
    
    // Remove typing indicator
    chatBox.removeChild(typingIndicator);

    // Append mentor response
    const mentorMessage = document.createElement("div");
    mentorMessage.className = "mentor-message";
    mentorMessage.textContent = "Mentor: " + response;
    chatBox.appendChild(mentorMessage);
    chatBox.scrollTop = chatBox.scrollHeight;
  } catch (err) {
    chatBox.removeChild(typingIndicator);

    const errorMessage = document.createElement("div");
    errorMessage.className = "error-message";
    errorMessage.textContent = "Mentor: Sorry, something went wrong.";
    chatBox.appendChild(errorMessage);
    chatBox.scrollTop = chatBox.scrollHeight;
  }
}

async function getMentorReply(userMessage) {
  // Simulate response delay
  await new Promise(res => setTimeout(res, 1500));

  // Replace this part with real API call if needed
  const mockReplies = [
    "Hii Shivani! How are You.",
    "You can improve your resume by adding quantifiable achievements.",
    "Start by applying to roles that match your current skill set.",
    "Keep learning and practicing – you're doing great!",
    "Use action verbs to make your experience stand out."
  ];

  return mockReplies[Math.floor(Math.random() * mockReplies.length)];
}






// Dashboard Insights 


  // Load from localStorage or initialize to 0
  let internshipsViewed = Number(localStorage.getItem("internshipsViewed")) || 0;
  let internshipsApplied = Number(localStorage.getItem("internshipsApplied")) || 0;
  let shortlistedCount = Number(localStorage.getItem("shortlistedCount")) || 0;
  let interviewCount = Number(localStorage.getItem("interviewCount")) || 0;

  // Function to update HTML
  function updateStats() {
    document.getElementById("internshipsViewed").textContent = internshipsViewed;
    document.getElementById("internshipsApplied").textContent = internshipsApplied;
    document.getElementById("shortlistedCount").textContent = shortlistedCount;
    document.getElementById("interviewCount").textContent = interviewCount;
  }

  // Simulate viewing an internship
  function viewInternship() {
    internshipsViewed++;
    localStorage.setItem("internshipsViewed", internshipsViewed);
    updateStats();
  }

  // Simulate applying to internship
  function applyInternship() {
    internshipsApplied++;
    localStorage.setItem("internshipsApplied", internshipsApplied);

    // Random chance of shortlisting and interview scheduling
    if (Math.random() < 0.4) {
      shortlistedCount++;
      localStorage.setItem("shortlistedCount", shortlistedCount);

      if (Math.random() < 0.5) {
        interviewCount++;
        localStorage.setItem("interviewCount", interviewCount);
      }
    }
    updateStats();
  }

  // Reset stats
  function resetStats() {
    internshipsViewed = internshipsApplied = shortlistedCount = interviewCount = 0;
    localStorage.clear();
    updateStats();
  }

  // Initialize on page load
  updateStats();





// Sample notifications data (you can replace this with real-time actions or API calls)
let notifications = [
  "🎯 You have been shortlisted for the Backend Developer position at Infosys.",
  "📨 Application received for UI/UX Intern at Adobe India.",
  "✅ Your resume has been viewed by the HR at Wipro Technologies.",
  "📅 Interview scheduled with TCS for the Data Analyst Internship tomorrow at 11:00 AM.",
  
  "🚀 New opening at Ola for Cloud Computing Intern just listed!",
  "📨 Your profile was viewed by Paytm for Full Stack Internship.",
  "Your resume was rated highly by Google.",
  "Microsoft has added you to their watchlist.",
  "Amazon scheduled a second interview.",
  "Your application was updated by Flipkart.",
  "PhonePe has marked your resume as a top match.",
  "MakeMyTrip HR has viewed your profile.",
  "Zomato sent you an update for your application.",
  "Swiggy approved your profile for the next round.",
  "Nykaa wants to schedule a culture-fit interview.",
  "Paytm has sent a confirmation for the interview.",
  "🧠 New internship alert: Machine Learning Intern at Google Research.",
  "💼 You applied to Frontend Developer at Flipkart.",
  "📨 Congratulations! You’ve been selected for a phone screening with Accenture.",
  "📢 Amazon has posted a new SDE Internship. Apply before April 30th!",
  "📬 Cover letter received by Zomato for Content Marketing Intern.",
  "📍 Reminder: Your interview with Deloitte is in 24 hours.",
  "📝 Resume updated successfully. Sent to Microsoft HR panel.",
  "LinkedIn tagged your resume as 'Impressive'.",
  "🔔 Reminder: Apply for Data Engineering role at Byju’s today.",
  "📩 You got a reply from Mentor regarding your resume for LinkedIn job post.",
  "📨 You’ve been invited to an HR round with Cognizant.",
  "👨‍💼 New message from HR at Capgemini: “Please share availability for a quick call.”",
  "✅ Successfully applied to Backend Intern at Swiggy.",
  "📈 Your application to AI/ML Intern at NVIDIA has been moved to ‘Under Review’.",
  "🔔 Your internship duration feedback at Tech Mahindra is due today.",
  
];

let currentIndex = 0;

function showNextNotification() {
  const list = document.getElementById("notificationList");

  const li = document.createElement("li");
  li.className = "notification-item";
  li.innerHTML = `
    ${notifications[currentIndex]}
    <div class="notification-time">${new Date().toLocaleTimeString()}</div>
  `;

  list.appendChild(li);

  // Limit to last 10 notifications
  if (list.children.length > 30) {
    list.removeChild(list.firstElementChild);
  }

  list.scrollTop = list.scrollHeight;
  currentIndex = (currentIndex + 1) % notifications.length;
}

window.addEventListener("DOMContentLoaded", () => {
  showNextNotification();
  setInterval(showNextNotification, 10000); // every 10 seconds
});