import cookie from "cookie";

export default function handler(req, res) {
  res.setHeader(
    "Set-Cookie",
    cookie.serialize("token", "", {
      httpOnly: true,
      maxAge: 0,
      path: "/",
      sameSite: "strict",
    })
  );

  res.status(200).json({ message: "Logged out successfully" });
}
