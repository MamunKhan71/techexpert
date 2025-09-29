"use client";
import { FloatingWhatsApp } from "react-floating-whatsapp";

const WhatsappButton = () => {
    return (
        <FloatingWhatsApp
            phoneNumber="+8801886990302"
            notificationSound={true}
            notificationSoundSrc="/public/whatsapp.mp3"
            accountName="TechExpert"
            avatar="/techexpert-logo.webp"
        />
    )
}

export default WhatsappButton