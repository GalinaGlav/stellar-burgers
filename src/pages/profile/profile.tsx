import { ProfileUI } from '@ui-pages';
import { FC, SyntheticEvent, useEffect, useState } from 'react';
import { useDispatch, useSelector } from '../../services/store';
import { updateUser } from '../../slices/user/user';
import { TRegisterData } from '@api';
import { Preloader } from '@ui';

export const Profile: FC = () => {
  const { data, loading } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  const [formValue, setFormValue] = useState({
    name: data.name,
    email: data.email,
    password: ''
  });

  useEffect(() => {
    setFormValue((prevState) => ({
      ...prevState,
      name: data.name || '',
      email: data.email || ''
    }));
  }, [data]);

  const isFormChanged =
    formValue.name !== data.name ||
    formValue.email !== data.email ||
    !!formValue.password;

  const handleSubmit = (e: SyntheticEvent) => {
    e.preventDefault();
    const updatedData: Partial<TRegisterData> = {};
    if (formValue.name !== data.name) {
      updatedData.name = formValue.name;
    }
    if (formValue.email !== data.email) {
      updatedData.email = formValue.email;
    }
    if (!!formValue.password) {
      updatedData.password = formValue.password;
    }
    dispatch(updateUser(updatedData));
  };

  const handleCancel = (e: SyntheticEvent) => {
    e.preventDefault();
    setFormValue({
      name: data.name,
      email: data.email,
      password: ''
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormValue((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value
    }));
  };

  if (loading) {
    return <Preloader />;
  }
  return (
    <ProfileUI
      formValue={formValue}
      isFormChanged={isFormChanged}
      handleCancel={handleCancel}
      handleSubmit={handleSubmit}
      handleInputChange={handleInputChange}
    />
  );
};
