import React from 'react'
import NavBar from '../Components/NavBar'

export default function DashBoard() {
    return (
        <>
            <NavBar isLoggedIn={true} highlight="dashboard" />
            <div className="min-h-screen bg-gray-50 pt-20">
                <div className="max-w-7xl mx-auto px-6 py-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-6">Dashboard</h1>
                    <div className="bg-white rounded-xl shadow-sm p-6">
                        <p className="text-gray-600">Welcome to your dashboard!</p>
                    </div>
                </div>
            </div>
        </>
    )
}

