import Reactotron, { networking, openInEditor } from "reactotron-react-native";

Reactotron.configure({
    name: "My RN POC"
})
    .useReactNative() 
    .use(networking()) 
    .use(openInEditor())
    .connect(); 