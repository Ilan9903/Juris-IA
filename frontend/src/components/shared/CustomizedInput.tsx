import TextField from "@mui/material/TextField";

type Props = {
  name: string;
  type: string;
  label: string;
};

const CustomizedInput = (props: Props) => {
  return (
    <TextField
      margin="normal"
      fullWidth // Prend toute la largeur disponible
      InputLabelProps={{ style: { color: "white" } }}
      name={props.name}
      label={props.label}
      type={props.type}
      InputProps={{
        style: {
          borderRadius: 10,
          fontSize: 20,
          color: "white",
          backgroundColor: "#333",
        },
      }}
    // La largeur maximale sur les grands écrans
    // est gérée par le conteneur parent dans Login.tsx et Signup.tsx
    />
  );
};

export default CustomizedInput;