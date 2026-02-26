import React, { useState } from "react";
import axios from "axios";

const LoginWithOTP = () => {

    const [phone, setPhone] = useState("");
    const [otp, setOtp] = useState("");
    const [step, setStep] = useState(1);
    const [message, setMessage] = useState("");

    const sendOTP = async () => {
        try {
            await axios.post("http://localhost:5000/send-otp", { phone });
            setStep(2);
            setMessage("OTP sent successfully");
        } catch (error) {
            setMessage("Failed to send OTP");
        }
    };

    const verifyOTP = async () => {
        try {
            const response = await axios.post(
                "http://localhost:5000/verify-otp",
                { phone, otp }
            );

            localStorage.setItem("token", response.data.token);
            setMessage("Login Successful 🎉");

        } catch (error) {
            setMessage("Invalid OTP");
        }
    };

    return (
        <div>
            <h2>Login with OTP</h2>

            {step === 1 && (
                <>
                    <input
                        type="text"
                        placeholder="Enter Phone"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                    />
                    <button onClick={sendOTP}>Send OTP</button>
                </>
            )}

            {step === 2 && (
                <>
                    <input
                        type="text"
                        placeholder="Enter OTP"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                    />
                    <button onClick={verifyOTP}>Verify OTP</button>
                </>
            )}

            <p>{message}</p>
        </div>
    );
};

export default LoginWithOTP;