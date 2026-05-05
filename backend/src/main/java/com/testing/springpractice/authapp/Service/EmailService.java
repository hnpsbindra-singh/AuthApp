package com.testing.springpractice.authapp.Service;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {
    @Autowired
    private JavaMailSender javaMailSender;

    @Value("${spring.mail.properties.mail.smtp.from}")
    private String fromEmail;

    public void sendWelcome(String toEmail, String name){
        SimpleMailMessage mailMessage = new SimpleMailMessage();
        mailMessage.setFrom(fromEmail);
        mailMessage.setTo(toEmail);
        mailMessage.setSubject("Welcome, " + name + "!");

        mailMessage.setText(
                "Hi " + name + ",\n\n" +
                        "Welcome aboard! We're excited to have you with us.\n\n" +
                        "Your account has been successfully created, and you're all set to get started.\n\n" +
                        "If you need any help, feel free to reach out anytime.\n\n" +
                        "Thanks for joining us!\n" +
                        "— Team"
        );

        javaMailSender.send(mailMessage);
    }
    public void sendRestotp(String toEmail, String otp){
        SimpleMailMessage mailMessage = new SimpleMailMessage();
        mailMessage.setFrom(fromEmail);
        mailMessage.setTo(toEmail);
        mailMessage.setSubject("Here is Your otp");
        mailMessage.setText("Your otp is " + otp);

        javaMailSender.send(mailMessage);

    }
}
