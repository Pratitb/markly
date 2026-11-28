import React from 'react'

const Layout = ({ children }: { children: React.ReactNode }) => {
    return (
        <main className='bg-gray-950 min-h-screen'>
            <div className="container">
                {/* header */}
                <div className='mb-6'>
                    <h1 className='text-gray-300 font-semibold text-xl capitalize tracking-widest'>markly</h1>
                    <p className='text-gray-500 capitalize text-sm'>all your saved links in one place.</p>
                </div>
                {children}
            </div>
        </main>
    )
}

export default Layout