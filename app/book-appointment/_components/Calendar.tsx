'use client'
import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";
export default function CalendarScheduler() {
    useEffect(() => {
        (async function () {
            const cal = await getCalApi({ "namespace": "30min" });
            cal("ui", { "hideEventTypeDetails": false, "layout": "month_view" });
        })();
    }, [])
    return (
        <div className="relative w-full h-full container mx-auto overflow-hidden">
            <div className="text-center mt-12">
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Book Appointment</h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                    Ready to transform your business? Let's discuss your project and explore how we can help you achieve your
                    goals.
                </p>
            </div>
            <div className="w-full h-full mt-10">
                <Cal
                    namespace="30min"
                    className="w-full h-full"
                    calLink="acote-schedule/30min"
                    style={{ width: "100%", height: "100%" }}
                    config={{ "layout": "month_view" }}
                />
            </div>
            <div className="hidden md:block bg-white absolute bottom-0 z-30 py-8 px-12 left-1/2 -translate-x-1/2">
            </div>
        </div>
    )
};