import {Div} from "./aboutStyle";
const About =()=>{
return(
    <Div id="about" className="container">
        <h5>Get to Know</h5>
        <h2>About me</h2>
        <p>
        Hi, I'm Ikram Mohideen, a Full Stack Developer (3+ years) specializing in React.js, TypeScript, Node.js, and SQL. My experience spans high-performance frontend architecture—achieving up to 50% faster load times and a 20% drop in bounce rate on Steve AI 2.0—as well as REST APIs, multi-currency billing workflows, and payment integrations (Braintree and Razorpay). Recognized as Best Performer of the Year, I focus on clean, reusable UI, reliable unit testing with Jest, and smooth end-to-end user experiences.
        </p>
        <a href="#contact" className="btn btn-primary">Let's Talk</a>
    </Div>
    )
}
export default About;