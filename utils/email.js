var nodemailer = require('nodemailer');
var smtpTransport = require('nodemailer-smtp-transport');

const sendEmailToUser = (user, forgetCode) => {
	try {
		var transporter = nodemailer.createTransport(smtpTransport({
			service: 'gmail',
			host: 'smtp.gmail.com',
			auth: {
				user: 'umeermt@gmail.com',
				pass: 'gkgnsdeomolrvcor'
			}
		}));
		var mailOptions = {
			from: 'thefirstchoice@gmail.com',
			to: 'itsmeumer96@gmail.com',
			subject: 'Your verification code for www.thefirstchoice.org',
			text: `Hi ${user.username} Welcome! Verification code is ${forgetCode}`
		};

		transporter.sendMail(mailOptions, function (error, info) {
			if (error) {
				console.log(error);
			} else {
				console.log('Email sent: ' + info.response);
			}
		});
	} catch (err) {
		console.log(err);
	}
};

module.exports = sendEmailToUser;
