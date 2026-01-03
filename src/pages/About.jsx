// src/pages/About.jsx
import React from "react";
import PortraitPro from "../components/PortraitPro";

const About = () => {
    return (
        <section id="about" className="py-24 px-4">
            <div className="mx-auto max-w-6xl grid items-start gap-10 md:grid-cols-2">
                {/* Left: About text */}
                <div className="max-w-2xl">
                    <h3 className="text-3xl font-bold mb-4">About Me</h3>

                    <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-200">
                        I’m a Power BI Developer with 4+ years of experience designing and deploying data-driven business intelligence solutions in dynamic environments. My expertise lies in transforming complex datasets into actionable insights, enabling data-driven decision-making and business process optimization.

                        While my primary focus is on Power BI development, I have honed strong skills in data cleaning, data visualization, and ETL processes using Power BI, DAX, SQL, and Power Query. I’m passionate about creating dashboards and reports that not only provide transparency but also enhance strategic decision-making across teams.

                        I have worked with diverse teams to integrate data from multiple sources, including Google Analytics and Snowflake, and developed real-time reports that have led to measurable improvements in ROI, customer retention, and operational efficiency. My approach is rooted in problem-solving and delivering high-impact, user-friendly reporting solutions that support business growth.

                        Open to new challenges in Data Analytics, Business Intelligence, and Power BI development, I’m eager to continue applying my technical expertise to help businesses leverage data for better decision-making and process improvement.
                        
                    </p>

                    

                    {/* Open Source & Community Section (DeepStream only) */}
                    <section id="community" className="py-16">
                        <h3 className="text-2xl font-bold mb-4">Open Source & Community</h3>
                        <p className="mb-4">
                            Active in the <span className="font-medium">NVIDIA DeepStream</span> community—sharing solutions, examples, and troubleshooting tips.
                        </p>
                        <ul className="list-disc ml-6 space-y-2">
                            <li>
                                <a
                                    href="https://forums.developer.nvidia.com/u/s.jagannath/summary"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-indigo-600 hover:underline"
                                >
                                    NVIDIA Developer Forums — DeepStream Profile
                                </a>
                            </li>
                        </ul>
                    </section>
                </div>

                {/* Right: Advanced animated portrait (sticky, parallax, tilt, shine, orbiters) */}
                <div className="flex justify-center md:justify-end">
                    <PortraitPro
                        src="/jagan.jpeg"
                        size="clamp(260px, 32vw, 480px)"
                        intensity="high"
                        orbiters={4}
                        shine
                        tilt
                        kenBurns
                        grayscaleOnIdle
                        alignToSelector="#LoRA"  // align with the “Open Source & Community” headline on md+
                        alignOffsetPx={8}             // fine-tune: nudge a bit further down
                    />
                </div>
            </div>
        </section>
    );
};

export default About;
