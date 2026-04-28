import { Example } from 'bentest-cap-plugin-no-spm';

window.testEcho = () => {
    const inputValue = document.getElementById("echoInput").value;
    Example.echo({ value: inputValue })
}
