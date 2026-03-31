function Contact() {
  return (
    <div className="flex-1 max-w-7xl mx-auto w-full px-6 pt-32 pb-16 animate-[fadeIn_0.5s_ease-out]">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">Get in Touch</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          We're here to help. Reach out to us using the contact details below.
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="glass p-8 md:p-12 rounded-2xl grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-gray-900 dark:text-gray-100">

          <div className="flex flex-col items-center gap-4 p-6 hover:bg-gray-50/50 dark:hover:bg-white/5 rounded-xl transition-all duration-300">
            <div className="w-16 h-16 flex items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 mb-2">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold">Office Location</h3>
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d465.00194374989405!2d79.55771356854765!3d10.934683761192!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a553103bbd82581%3A0x5699288904de1e8c!2sINDIAN%20TRADERS!5e0!3m2!1sen!2sin!4v1774335659384!5m2!1sen!2sin" 
            width="300" 
            height="450"
             //style="border:0;" 
             style={{ border: 0 }}

            loading="lazy" >

            </iframe>

            <p className="text-gray-600 dark:text-gray-400">Indian Traders<br />Tamil Nadu, India</p>
          </div>

          <div className="flex flex-col items-center gap-4 p-6 hover:bg-gray-50/50 dark:hover:bg-white/5 rounded-xl transition-all duration-300">
            <div className="w-16 h-16 flex items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 mb-2">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold">Phone Number</h3>
            
            <a href="tel:+917358844543">Call Us: +91 73588 44543</a>
          </div>

          <div className="flex flex-col items-center gap-4 p-6 hover:bg-gray-50/50 dark:hover:bg-white/5 rounded-xl transition-all duration-300">
            <div className="w-16 h-16 flex items-center justify-center rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 mb-2">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold">Email Address</h3>
            <p className="text-gray-600 dark:text-gray-400">indiantradersery@gmail.com</p>

            <a href="mailto:indiantradersery@gmail.com?subject=Enquiry&body=Hii Sir,I want details about AAC blocks"> Send Mail </a>
            
          </div>

        </div>
      </div>
    </div>
  );
}

export default Contact;