import { List, Datagrid, TextField, ImageField } from 'react-admin';

export const PostList = () => (
  <List>
    <Datagrid>
      <TextField source="id" />
      <TextField source="name" />
      <TextField source="gender" />
      <ImageField source="img" />
    </Datagrid>
  </List>
);
