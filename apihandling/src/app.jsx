
import { useEffect } from "react";
import { fetchdata } from "./slice1";
import { useSelector, useDispatch } from "react-redux";

function App() {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchdata());
    }, [dispatch]);

    const { loading, data, error } = useSelector(
        (state) => state.slice1
    );

    if (loading) {
        return <h2>Data is loading. Wait for some time...</h2>;
    }

    if (error) {
        return <h2>Error occurred: {error}</h2>;
    }

    return (
        <div style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
            justifyContent: "center",
            padding: "20px"
        }}>
            {data.map((profile) => {
                return (
                    <div key={profile.id} style={{
                        width: "200px",
                        padding: "20px",
                        border: "1px solid #ddd",
                        borderRadius: "12px",
                        textAlign: "center",
                        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                        backgroundColor: "white"
                    }}>
                        <img
                            src={profile.avatar_url}
                            alt={profile.login}
                            style={{
                                width: "100px",
                                height: "100px",
                                borderRadius: "50%"
                            }}
                        />

                        <h3>{profile.login}</h3>

                        <a
                            href={profile.html_url}
                            target="_blank"
                            rel="noreferrer"
                            style={{
                                display: "inline-block",
                                padding: "8px 15px",
                                backgroundColor: "#24292e",
                                color: "white",
                                textDecoration: "none",
                                borderRadius: "6px"
                            }}
                        >
                            View Profile
                        </a>
                    </div>
                );
            })}
        </div>
    );
}

export default App;
