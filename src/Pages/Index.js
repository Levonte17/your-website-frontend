import { UseState } from "react";

function Index(props){
    const [newForm, setNewForm] = UseState({
        name: '',
        title: '',
        image: ''
    });
    const loaded = () =>{
        return props.people.map(person => (
            <div className="person" key={person._id}>
                <h1> {person.name} </h1>
            </div>
        ))
    };
    const loading = () => {
        <h1>Loading...</h1>;
    };
    const handleChange = () => {};
    const handleSubmit = () => {};

    return (
        <section>
                { props.people ? loaded() : loading() }
            <form>
                <label> Name:
                    <input type="text" name="Your Name" 
                    value={newForm.name} onChange={handleChange}  placeholder="Name"/>
                </label>
                <label> title:
                    <input type="text" name="title" 
                    value={newForm.title} onChange={handleChange} placeholder="Job Title"/>
                </label>
                <label> image:
                    <input type="text" name="image" 
                    value={newForm.image} onChange={handleChange} placeholder="Upload Image .jpeg"/>
                </label>
                <label>:
                    <input type="submit" 
                    value="submit" />
                </label>
            </form>
        </section>
    )
};
    /*if (props.people) {
        return props.people.map(person => (
            <div className="person" key={person._id}>
                <h1> {person.name} </h1>
            </div>
        ))
    }
    return <h1>Loading...</h1>
    */
export default Index;