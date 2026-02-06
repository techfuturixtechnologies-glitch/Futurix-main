import { contactDetails } from "../data/siteContent";

export default function Contact() {
    return (
        <div className="section">
            <h2>Contact Us</h2>
            <p>Email: {contactDetails.email}</p>
            <p>Phone: {contactDetails.phone}</p>
            <p>Address: {contactDetails.address}</p>
        </div>
    );
}
