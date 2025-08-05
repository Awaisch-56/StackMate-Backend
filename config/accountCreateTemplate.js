export const ACCOUNT_CREATED_TEMPLATE = `

<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml">

<head>
  <title>Account Created</title>
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600&display=swap" rel="stylesheet" type="text/css">
  <style type="text/css">
    body {
      margin: 0;
      padding: 0;
      font-family: 'Open Sans', sans-serif;
      background: #f3f4f6;
    }

    table, td {
      border-collapse: collapse;
    }

    .container {
      width: 100%;
      max-width: 500px;
      margin: 70px auto;
      background-color: #ffffff;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 0 10px rgba(0, 0, 0, 0.05);
    }

    .header {
      background-color: #4C83EE;
      padding: 30px;
      text-align: center;
    }

    .header img {
      width: 50px;
      height: 50px;
      margin-bottom: 10px;
    }

    .header h1 {
      margin: 0;
      font-size: 22px;
      color: #ffffff;
    }

    .main-content {
      padding: 40px 30px;
      color: #333;
    }

    .main-content p {
      font-size: 14px;
      line-height: 1.6;
      margin: 12px 0;
    }

    .highlight {
      color: #4C83EE;
      font-weight: bold;
    }

    .email-box {
      background: #f0f5ff;
      border: 2px dashed #4C83EE;
      border-radius: 10px;
      padding: 14px;
      font-size: 16px;
      text-align: center;
      color: #4C83EE;
      font-weight: bold;
      word-break: break-all;
      margin: 24px 0;
    }

    .footer {
      padding: 20px 30px;
      font-size: 12px;
      color: #777;
      text-align: center;
      background-color: #f9fafb;
    }

    @media only screen and (max-width: 480px) {
      .container {
        width: 90% !important;
      }
    }
  </style>
</head>

<body>
  <table width="100%" cellspacing="0" cellpadding="0" border="0" align="center">
    <tr>
      <td align="center">
        <table class="container">
          <tr>
            <td class="header">
              <img src="https://cdn-icons-png.flaticon.com/512/847/847969.png" alt="Welcome Icon" />
              <h1>Welcome to StackMate!</h1>
            </td>
          </tr>
          <tr>
            <td class="main-content">
              <p>Hello,</p>
              <p>We’re excited to have you on board. Your account has been successfully created with the email:</p>
              <div class="email-box">{{email}}</div>
              <p>You can now log in and explore all the features of our app.</p>
              <p>If you didn’t sign up for this account, please ignore this message.</p>
              <p>Thanks for joining us!</p>
              <p class="highlight">— The StackMate Team</p>
            </td>
          </tr>
          <tr>
            <td class="footer">
              &copy; ${new Date().getFullYear()} StackMate. All rights reserved.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;
