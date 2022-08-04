const {template} = require('lodash');
var nodemailer = require('nodemailer');
var smtpTransport = require('nodemailer-smtp-transport');
const path = require('path');
const {ForgotEmailTemplate, verifyAccTemplate} = require('../template/email');

const chooseTemplate = (templateType, value) => {

	if (templateType == 'forgot') {
		return ForgotEmailTemplate(value)
	}
	if (templateType == 'verification') {
		return verifyAccTemplate(value)
	}
}


const sendEmailToUser = (user, value, type) => {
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
			html: chooseTemplate(type, value),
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
