import { Metadata } from "next";
import CalendarScheduler from "./_components/Calendar";
import CTASection from "@/components/cta-section";

export const metadata: Metadata = {
    title: 'Book Appointment',
    description: 'Schedule your consultation with Acote Group to explore our innovative IT and BPO solutions tailored for your business needs.',
    keywords: ['Acote Group', 'Book Appointment', 'IT Solutions', 'BPO Services', 'Consultation', 'Business Solutions'],
}
const BookAppointment = () => {
    return (
        <div>
            <div className='h-full w-full flex items-center justify-center relative'>
                <img src="/cal-bg.webp" alt="cal-bg" className="absolute inset-0 object-cover w-full h-full opacity-50" />
                <div className='w-full h-full '>
                    <CalendarScheduler />
                </div>
            </div>
            <CTASection />
        </div>
    )
}

export default BookAppointment