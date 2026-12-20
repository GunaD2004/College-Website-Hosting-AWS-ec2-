# 🎓 College Website with AWS Integration

## 📌 Project Overview

This project is a static college website hosted on Amazon EC2. It includes an online student admission form integrated with AWS Lambda and Amazon DynamoDB.

When a student submits the admission form, the application details are processed by AWS Lambda and stored in DynamoDB.

## 🏗️ AWS Architecture

**College Website (EC2)** → **Lambda Function URL** → **Amazon DynamoDB**

## 🛠️ Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### AWS Cloud Services
- Amazon EC2 – Static website hosting
- AWS Lambda – Serverless backend processing
- Amazon DynamoDB – Student application data storage
- Lambda Function URL – HTTP endpoint for form submissions

### Version Control
- Git
- GitHub

## ⚙️ Project Workflow

1. Students visit the college website hosted on EC2.
2. Students fill in the online admission form.
3. JavaScript sends the form data to the Lambda Function URL.
4. AWS Lambda executes the Python function.
5. Lambda stores the application details in Amazon DynamoDB.
6. The application submission confirmation is displayed.

## 📂 Project Structure

```text
College-Website-AWS/
├── frontend/
├── lambda/
├── dynamodb/
├── README.md
└── .gitignore
```

## 🔐 Security

- AWS credentials are not stored in the source code.
- DynamoDB access is controlled using IAM permissions.
- Student application data is stored in DynamoDB, not GitHub.

## 🎯 Project Objective

To demonstrate practical AWS Cloud integration by combining static website hosting, ec2 server, and NoSQL database services.

## 👨‍💻 Author

Guna D

MSc Computer Science

Interested in AWS Cloud and DevOps Engineering.

---

⭐ This project demonstrates practical experience with AWS Cloud services, serverless architecture, and GitHub version control.