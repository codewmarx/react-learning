// import { Welcome } from "./Welcome";
// import { Button } from "./Button";
// import { Hello } from "./Hello";
// import { HelloWithoutJsx } from "./Hello";
// import { UserProfile } from "./UserProfile";
// import { Contact } from "./ContactForm";
// import { CandidateProfile } from "./CandidateProfile";
// import { Product } from "./Product";
// import { StyledForm } from "./StyledForm";
// import { Greeting } from "./Greeting";
// import { UserCard } from "./UserCard";
// import { CardWrapper } from "./CardWrapper";
// import { UserDetails } from "./UserDetails";
// import { RoleLists } from "./RoleLists";
// import { NameLists } from "./NameLists";
// import { Alert } from "./Alert";
// import { NewButton } from "./NewButton";
// import { CustomButton } from "./CustomButton";
// import { ContactInfo } from "./ContactInfo";
// import { NewsLetter } from "./NewsLetter";
// import { Menu } from "./Menu";
import { Counter } from "./Counter";
import { LoginCard } from "./LoginCard";
import { UserDashboard } from "./UserDashboard";
import "./index.css";

function App() {
  return (
    <div>
      <h2>React Counter</h2>
      <UserDashboard isPremium={true} />
      <Counter />
      <LoginCard />

      {/* <Menu />
      <ContactInfo />
      <NewsLetter />
      <CustomButton text="Like"></CustomButton>
      <CustomButton text="Save"></CustomButton>
      <Alert type="success">Your changes have been made!</Alert>
      <Alert type="error">Something went wrong!</Alert>
      <NewButton></NewButton> */}

      {/* <NameLists />
      <RoleLists />
      <UserDetails
        name="Spiderman"
        isOnline={true}
        isPremium={true}
        isNew={true}
        role="vip"
      />
      <UserDetails
        name="Captain America"
        isOnline={true}
        hideOffline={true}
        isPremium={true}
        role="admin"
      /> */}

      {/* <CardWrapper title="Personal Details:">
        <p>Black America</p>
        <p>Mamba</p>
        <p>Deceased</p>
        <button id="btn-id">Edit Profile</button>
      </CardWrapper>

      <UserCard id={10} age={22} email="garado602@gmail.com" address="Canada" />

      <Greeting message="Greetings" name="Wanda" />
      <Greeting name="Dr. Strange" />
      <Greeting message="Good Day" />
      <Greeting />

      <Welcome name="Dr.Doom" status="Angry" />
      <Welcome name="Thor" status="Anxious" />

      <Product
        productName="Iphone 2026"
        price={100000}
        Available={false}
        categories={["Gaming", "Social Media", "Streaming"]}
      />

      <CandidateProfile />
      <StyledForm />
      <Contact />
      <UserProfile />
      <Hello />
      <Button /> */}
    </div>
  );
}

export default App;
