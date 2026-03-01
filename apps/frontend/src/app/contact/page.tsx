export default function ContactPage() {
    return (
        <div className="container mx-auto py-16 px-4">
            <h1 className="text-4xl font-bold mb-8">Contact Us</h1>
            <div className="max-w-xl">
                <p className="text-lg text-muted-foreground mb-8">
                    We'd love to hear from you. Please fill out the form below or reach out to us directly.
                </p>

                <form className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium mb-2">Name</label>
                        <input type="text" className="w-full p-2 border rounded-md dark:bg-zinc-900" placeholder="Your name" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Email</label>
                        <input type="email" className="w-full p-2 border rounded-md dark:bg-zinc-900" placeholder="your@email.com" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Message</label>
                        <textarea className="w-full p-2 border rounded-md h-32 dark:bg-zinc-900" placeholder="How can we help?"></textarea>
                    </div>
                    <button type="button" className="bg-primary text-primary-foreground px-6 py-2 rounded-md font-medium">
                        Send Message
                    </button>
                </form>

                <div className="mt-12">
                    <h2 className="text-2xl font-semibold mb-4">Direct Contact</h2>
                    <p>Email: support@ecommerce.com</p>
                    <p>Phone: +1 (555) 123-4567</p>
                </div>
            </div>
        </div>
    );
}
