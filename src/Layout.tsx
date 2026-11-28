import React from 'react'

const Layout = ({ children }: { children: React.ReactNode }) => {
    return (
        <main className='bg-gray-950 min-h-screen'>
            <div className="container">
                <h1 className='text-gray-300 font-semibold text-2xl capitalize tracking-widest'>markly</h1>
                <p className='text-gray-500'>all your saved links in one place.</p>
                {children}
            </div>
        </main>
    )
}

export default Layout