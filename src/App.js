import * as React from "react";
import { Admin, Resource, List, Datagrid, TextField, EditGuesser, Create, SimpleForm, TextInput } from "react-admin";
import jsonServerProvider from "ra-data-json-server";
import { StudentEdit } from "./Data/StudentEdit";

const baseUrl = "https://67be8867b2320ee050106cf7.mockapi.io";
const baseDataProvider = jsonServerProvider(baseUrl);

const dataProvider = {
  ...baseDataProvider,
  getList: (resource, params) => {
    return fetch(`${baseUrl}/${resource}`)
      .then(response => response.json())
      .then(data => ({
        data,
        total: data.length,
      }));
  }, 
};



const StudentCreate = () => (
  <Create>
    <SimpleForm>
      <TextInput source="name" />
      <TextInput source="gender" />
      <TextInput source="img" />
    </SimpleForm>
  </Create>
);

const StudentList = () => (
  <List pagination={false}>
    <Datagrid>
      <TextField source="id" />
      <TextField source="name" />
      <TextField source="gender" />
    </Datagrid>
  </List>
);

const App = () => (
  <Admin dataProvider={dataProvider}> 
    <Resource name="student" list={StudentList} edit={StudentEdit}  create={StudentCreate}/>
  </Admin>
);

export default App;
