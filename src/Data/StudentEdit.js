import { Edit, SimpleForm, TextInput } from 'react-admin';

export const StudentEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="name" />
            <TextInput source="gender" />
            <TextInput source="img" />
            <TextInput source="id" />
        </SimpleForm>
    </Edit>
);