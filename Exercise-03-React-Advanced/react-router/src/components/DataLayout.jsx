import { NavLink, Outlet, useLocation } from "react-router";
// Import css yang berisi style a.active, karena merupakan style default yang digunakan Navlink untuk menandai pathname yang sedang diakses saat ini
import "../style/data.css";

export default function DataLayout() {
  const location = useLocation();

  // console.log(location);
  //   {pathname: '/data/product/search', search: '?name=risky', hash: '', state: null, key: '6454nsxm', …}
  // hash
  // :
  // ""
  // key
  // :
  // "6454nsxm"
  // mask
  // :
  // undefined
  // pathname
  // :
  // "/data/product/search"
  // search
  // :
  // ("?name=risky");
  //  Contoh output dari location

  return (
    <div>
      {/* Header halaman */}
      <header>
        <h1>Hallo dari index data</h1>
      </header>

      {/* Navlink untuk navigasi */}
      {/* Tidak menggunakan anchor tag, supaya setiap redirect tidak terjadi load ulang seluruh project */}
      <ul>
        <li>
          <NavLink to="/data/users">Users</NavLink>
        </li>
        <li>
          <NavLink to="/data/sallery">Salary</NavLink>
        </li>
        <li>
          <NavLink
            to={{
              pathname: "/data/product/1/iphone", // Rute yang ingin dituju
              search: "?name=iphone&price=1000", // Query parameter, ini berbeda dengan url params, dan akan ditangkap dengan useSearchParams
              hash: "#product-details", // Hash fragment yang bisa kita set agar ketika kita sampai dihalama tujuan, kita akan diarahkan ke section tertentu berdasarkan id element.
            }}
          >
            Product
          </NavLink>
        </li>

        {/* !! Catatan, kita bisa menggunakan Navlink untuk redirect pada halaman yang masih berada didalam web ktia sendiri (internal URL), dan kemudian kita bisa menggunakan Link untuk mengakses halaman yang mengarahkan kita keluar dari web kita (eksternal URL) */}
      </ul>

      {/* Penggunaan Outlet props untuk membuat hierarki path yang lebih struktur dalam nexted routing */}
      <section>
        <Outlet />
      </section>

      {/* Footer halaman */}
      <footer>
        <p>Footer index data</p>
        <p>
          Lokasi url mu:{" "}
          <span style={{ fontWeight: "bold" }}>{location.pathname}</span>
        </p>
      </footer>
    </div>
  );
}
