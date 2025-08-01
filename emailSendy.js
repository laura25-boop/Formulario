export async function sendFormData (formData) {
    const SERVICE_ID = 'service_d9bjp2g'
    const TEMPLATE_ID = 'template_id'

    const templateParms = {
        name: formData.get("name"),
        email: formData.get("email"),
        age: formData.get("number"),
        option: formData.getAll("dropodown").join(", "),
        comments: formData.get("textarea"),
    };
    return emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParms)
}