import React from 'react';
import ImageSrc from '../../../../assets/Ellipse2.png'; // Ensure this path is correct
import TopBar from './components/Topbar';
import { Layout } from './components';

function Permission() {
    const roles = [
        "Admin",
        "Management",
        "Support",
        "Finance",
        "Marketing",
        "Analytics",
        "Frontend",
        "Backend"
    ];
    
    const profiles = [
        { name: "Joe Doe", role: "Product Management" },
        { name: "Joe Doe", role: "Product Owner" },
        { name: "Joe Doe", role: "UX Designer" },
        { name: "Joe Doe", role: "Scrum Master" }
    ];

    return (
        <div>
            <Layout
                pageTitle="Permission"
                pageSubtitle="Set Up Automated and Scheduled Notifications"
            >
            {/* <div className="w-full h-[780px] p-4 poppins bg-white">
                <div className="flex">
                    <aside className="p-5 bg-white border-r border-gray-200 w-44">
                        <div className="p-3">Role</div>
                        <ul className="space-y-8 text-[13.33px]">
                            {roles.map((role, index) => (
                                <li key={index} className="cursor-pointer">{role}</li>
                            ))}
                            <li className="text-yellow-500 cursor-pointer">Add role</li>
                        </ul>
                    </aside>
                    <main className="flex-1 p-8 bg-white">
                        <div className="flex justify-between mb-6">
                            <div className="text-xl font-semibold whitespace-nowrap">Product Management Personnel</div>
                            <button className="px-6 py-3 text-white bg-black rounded-lg">Invite</button>
                        </div>
                        <div className="grid grid-cols-4 gap-6 mb-8">
                            {profiles.map((profile, index) => (
                                <div key={index} className="flex items-center gap-2 p-4 border border-gray-300 rounded-lg">
                                    <img 
                                        src={ImageSrc} 
                                        alt="Profile" 
                                        className={`h-10 rounded-full ${index === profiles.length - 1 ? 'w-10' : 'w-full'}`} 
                                    />
                                    <div className="flex-1">
                                        <div className="text-lg font-medium">{profile.name}</div>
                                        <div className="text-sm text-gray-500 whitespace-nowrap">{profile.role}</div>
                                    </div>
                                    <div className="ml-auto">...</div>
                                </div>
                            ))}
                        </div>
                        <div className="mb-6 font-semibold">Add or Remove Permission</div>
                        <div className="flex justify-between">
                            <div className="w-[48%]">
                                <h3 className="text-[13.13px] font-semibold mb-4">Access</h3>
                                <ul className="list-none space-y-2 text-[13.13px]">
                                    <li>View service coverage maps, user analytics, and operational metrics</li>
                                    <li><hr /></li>
                                    <li>Access usage statistics and performance metrics</li>
                                    <li><hr /></li>
                                    <li>Generate reports on feature usage and user engagement</li>
                                    <li><hr /></li>
                                    <li>Manage service coverage maps, user analytics, and operational metrics</li>
                                </ul>
                            </div>
                            <div className="w-[48%]">
                                <h3 className="mb-4 text-lg font-semibold">No access</h3>
                                <ul className="list-none space-y-2 text-[13.13px]">
                                    <li>Assign and manage user roles and permissions</li>
                                    <li><hr /></li>
                                    <li>Track live rides and view ride history</li>
                                    <li><hr /></li>
                                    <li>Monitor driver and passenger activities</li>
                                    <li><hr /></li>
                                    <li>Oversee transactions and payouts</li>
                                    <li><hr /></li>
                                    <li>Handle customer support tickets and issues</li>
                                    <li><hr /></li>
                                    <li>Generate financial reports and statements</li>
                                    <li><hr /></li>
                                    <li>Access detailed analytics and performance metrics</li>
                                    <li><hr /></li>
                                    <li>Update and deactivate user accounts</li>
                                </ul>
                            </div>
                        </div>
                    </main>
                </div>
            </div> */}
            </Layout>
        </div>
    );
}

export default Permission;
