import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { addDoc, collection, onSnapshot,getDocs } from 'firebase/firestore';
import { db } from '../database/firebaseInit';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


const initialState = {
  userList: [],
  isLoggedIn: false,
  userLoggedIn: null,  
};

// fetch user list from firestore and store in redux
export const getInitialUserList = createAsyncThunk(
  'auth/userList',
  (_, thunkAPI) => {
    const unsubscribe =onSnapshot(
      collection(db, 'busybuy-main'),
      (snapShot) => {
        const users = snapShot.docs.map((doc) => {
          return {
            id: doc.id,
            ...doc.data(),
          };
        });
        // console.log(users);
        
        thunkAPI.dispatch(setUserList(users));
      }
    );
  }
);


//create a new user if email doesn't already exist
export const createUserThunk = createAsyncThunk(
  'auth/createUser',
  async (data, thunkAPI) => {
    const { authReducer } = thunkAPI.getState();
    const { userList } = authReducer;

    const index = userList.findIndex((user) => user.email === data.email);

    if (index !== -1) {
      toast.error('Email is already in use!'); 
      return;
    }
    const docRef =await addDoc(collection(db, 'busybuy-main'), {
      name: data.name,  
      email: data.email,
      password: data.password,
      cart: [],
      orders: [],
    });
    toast.success('New User Created, Please Log In.');
    
  }
);


// authenticate and create session
export const createSessionThunk = createAsyncThunk(
  'auth/createSession',
  async (data, thunkAPI) => {
    const { authReducer } = thunkAPI.getState();
    const { userList } = authReducer;

    console.log('User List at login:', userList);
    const index = userList.findIndex((user) => user.email === data.email);

    if (index === -1) {
      toast.error('Email does not exist, Try again or SignUp Instead!!!');
      return false;
    }

    if (userList[index].password === data.password) {
      toast.success('Sign In Successfully!!!');

      thunkAPI.dispatch(setLoggedIn(true));
      thunkAPI.dispatch(setUserLoggedIn(userList[index]));

      window.localStorage.setItem('token', true);
      window.localStorage.setItem('index', JSON.stringify(userList[index]));
      return true;
    } else {
      toast.error('Invalid detail, Try Again');
      return false;
    }
  }
);


//clear session from local storage
export const removeSessionThunk = createAsyncThunk('auth/removeSession', () => {
  window.localStorage.removeItem('token');
  window.localStorage.removeItem('index');
});


//auth slice
const authSlice = createSlice({
  name: 'authentication',
  initialState,
  reducers: {
    setUserList: (state, action) => {
      state.userList = action.payload;
    },
    setLoggedIn: (state, action) => {
      state.isLoggedIn = action.payload;
    },
    setUserLoggedIn: (state, action) => {
      state.userLoggedIn = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(removeSessionThunk.fulfilled, (state) => {
      state.isLoggedIn = false;
      state.userLoggedIn = null;  
      toast.success('Sign Out Successfully!');
    });
  },
});

export const authReducer = authSlice.reducer;
export const { setUserList, setLoggedIn, setUserLoggedIn } = authSlice.actions;
export const authSelector = (state) => state.authReducer;
