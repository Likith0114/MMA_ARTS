function GoogleMap() {
    return (
        <div className="google-map">

            <iframe
                src="https://www.google.com/maps/embed?pb=!1m13!1m8!1m3!1d237.99589610830213!2d78.45451356399514!3d17.366892345801!3m2!1i1024!2i768!4f13.1!3m2!1i1024!2i768!4f13.1!3m2!1i1024!2i768!4f13.1!3m2!1i1024!2i768!4f13.1!3m2!1sen!2sin!4v1783709628160!5m2!1sen!2sin"
                width="100%"
                height="350"
                style={{ border: 0, borderRadius: "20px" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="MMA ART'S Location"
            ></iframe>

        </div>
    );
}

export default GoogleMap;