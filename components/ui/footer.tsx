import React from 'react'

const Footer = () => {
    return (
        <footer className="mt-8">
            <div className="neo-card p-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-[#444]">
                <div className="flex items-center gap-4">
                <span className='text-[#00ff41]'>Salim BOUSKINE</span>
                <span className="text-[#01d219]">|</span>
                <span className='text-[#00ff41]'>© Tous droits réservés.</span>
                </div>
                <div className="flex items-center gap-2">
                <span className="text-[#00ff41] typing-cursor">{'<'}/{'>'}</span>
                <span className='text-[#00ff41]'>Sortify</span>
                </div>
            </div>
            </div>
        </footer>
    )
}

export default Footer