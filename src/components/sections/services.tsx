"use client";

import { ShoppingBag, Bike, Car, Wrench } from "lucide-react";
import { motion } from "framer-motion";

const services = [
    {
        title: "Delivery",
        description: "Order groceries from your favourite vendors",
        icon: ShoppingBag,
        useCases: ["Grocery", "Convenience stores", "Food & essentials"],
    },
    {
        title: "Courier",
        description: "Order courier services for pickup and drop off",
        icon: Bike,
        useCases: ["Documents", "Parcels", "Business deliveries"],
    },
    {
        title: "Taxi",
        description: "Request taxi at affordable rates from anywhere",
        icon: Car,
        useCases: ["City rides", "On-demand transport", "Multiple vehicle types"],
    },
    {
        title: "Services",
        description: "Request handy men for casual services at home",
        icon: Wrench,
        useCases: ["Plumbing", "Electrical", "Cleaning", "Repairs"],
    },
];

export function Services() {
    return (
        <section id="services" className="w-full bg-[#FAFAFA] py-20 lg:py-24">
            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="mb-16 text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-4 text-3xl font-bold text-primary sm:text-4xl md:text-5xl"
                    >
                        What would you like to do?
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-gray-500"
                    >
                        Multiple services, one powerful platform.
                    </motion.p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative flex flex-col rounded-[24px] bg-white p-8 shadow-sm transition-shadow hover:shadow-md border border-gray-100"
                        >
                            <div className="flex items-start justify-between">
                                <div>
                                    <h3 className="text-2xl font-bold text-primary">{service.title}</h3>
                                    <p className="mt-2 text-sm text-gray-500">{service.description}</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/5 text-primary">
                                    <service.icon className="h-6 w-6" />
                                </div>
                            </div>

                            <div className="mt-8">
                                <div className="mb-4 flex items-center gap-2">
                                    <div className="h-4 w-1 rounded-full bg-secondary"></div>
                                    <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Use Cases</span>
                                </div>
                                <ul className="space-y-2">
                                    {service.useCases.map((useCase) => (
                                        <li key={useCase} className="flex items-center gap-2 text-sm text-gray-600">
                                            <span className="h-1.5 w-1.5 rounded-full bg-primary"></span>
                                            {useCase}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
