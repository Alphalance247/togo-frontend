import React from 'react';
import Image from '../../../assets/Ellipse 2.png';

function Permission() {
    return (
        <div className="w-[1100px] h-[780px] p-4 poppins bg-white">
            <div className="flex">
                <aside className="w-44 bg-white border-r border-gray-200 p-5">
                    <div className="p-3">Role</div>
                    <ul className="space-y-8 text-[13.33px]">
                        <li className="cursor-pointer">Admin</li>
                        <li className="cursor-pointer">Management</li>
                        <li className="cursor-pointer">Support</li>
                        <li className="cursor-pointer">Finance</li>
                        <li className="cursor-pointer">Marketing</li>
                        <li className="cursor-pointer">Analytics</li>
                        <li className="cursor-pointer">Frontend</li>
                        <li className="cursor-pointer">Backend</li>
                        <li className="cursor-pointer text-yellow-500">Add role</li>
                    </ul>
                </aside>
                <main className="flex-1 p-8 bg-white">
                    <div className="flex justify-between mb-6">
                        <div className="whitespace-nowrap text-xl font-semibold">Product Management Personnel</div>
                        <button className="bg-black py-3 px-6 text-white rounded-lg">Invite</button>
                    </div>
                    <div className="grid grid-cols-4 gap-6 mb-8">
                        <div className="flex items-center gap-2 border border-gray-300 p-4 rounded-lg">
                            <img src={Image} alt="Profile" className="w-10 h-10 rounded-full" />
                            <div>
                                <div className="text-lg font-medium">Joe Doe</div>
                                <div className="text-sm text-gray-500 whitespace-nowrap">Product Management</div>
                            </div>
                            <div className="ml-auto">...</div>
                        </div>
                        <div className="flex items-center gap-2 border border-gray-300 p-4 rounded-lg">
                            <img src={Image} alt="Profile" className="w-10 h-10 rounded-full" />
                            <div>
                                <div className="text-lg font-medium">Joe Doe</div>
                                <div className="text-sm text-gray-500 whitespace-nowrap">Product Owner</div>
                            </div>
                            <div className="ml-auto">...</div>
                        </div>
                        <div className="flex items-center gap-2 border border-gray-300 p-4 rounded-lg">
                            <img src={Image} alt="Profile" className="w-10 h-10 rounded-full" />
                            <div>
                                <div className="text-lg font-medium">Joe Doe</div>
                                <div className="text-sm text-gray-500 whitespace-nowrap">UX Designer</div>
                            </div>
                            <div className="ml-auto">...</div>
                        </div>
                        <div className="flex items-center gap-2 border border-gray-300 p-4 rounded-lg">
                            <img src={Image} alt="Profile" className="w-10 h-10 rounded-full" />
                            <div>
                                <div className="text-lg font-medium">Joe Doe</div>
                                <div className="text-sm text-gray-500 whitespace-nowrap">Scrum Master</div>
                            </div>
                            <div className="ml-auto">...</div>
                        </div>
                    </div>
                    <div className="mb-6 font-semibold">Add or Remove Permission</div>
                    <div className="flex justify-between">
                        <div className="w-[48%]">
                            <h3 className="text-[13.13px] font-semibold mb-4">Access</h3>
                            <ul className="list-none space-y-2 text-[13.13px]">
                                <li>View service coverage maps, user analytics, and operational metrics</li>
                                <hr />
                                <li>Access usage statistics and performance metrics</li>
                                <hr />
                                <li>Generate reports on feature usage and user engagement</li>
                                <hr />
                                <li>Manage service coverage maps, user analytics, and operational metrics</li>
                            </ul>
                        </div>
                        <div className="w-[48%]">
                            <h3 className="text-lg font-semibold mb-4">No access</h3>
                            <ul className="list-none space-y-2 text-[13.13px]">
                                <li>Assign and manage user roles and permissions</li>
                                <hr />
                                <li>Track live rides and view ride history</li>
                                <hr />
                                <li>Monitor driver and passenger activities</li>
                                <hr />
                                <li>Oversee transactions and payouts</li>
                                <hr />
                                <li>Handle customer support tickets and issues</li>
                                <hr />
                                <li>Generate financial reports and statements</li>
                                <hr />
                                <li>Access detailed analytics and performance metrics</li>
                                <hr />
                                <li>Update and deactivate user accounts</li>
                            </ul>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}

export default Permission;
