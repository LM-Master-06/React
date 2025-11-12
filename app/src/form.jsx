import {useState} from 'react';

function SimpleForm() {
    const [name, setName] = useState('');

    const handleSubmitbtn = (e) => {
        e.preventDefault();
        alert(`Form Submitted by: ${name}`);
    };
    return (
        <form onSubmit={handleSubmitbtn}>
            <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={e => setName(e.target.value)}
            />
            <button type="submit">Submit</button>
        </form>
    );
}
export default SimpleForm; 