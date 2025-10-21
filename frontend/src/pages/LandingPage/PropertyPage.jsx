import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { numberWithCommas } from "../../utils/utils";

const PropertyPage = () => {
  const [Property, setProperty] = useState([]);
  const [filter, setFilter] = useState({
    kategori_id: "",
    min_luas: "",
    max_luas: "",
    harga: "",
    lokasi: "",
  });
  const navigate = useNavigate();

  const getProperty = async () => {
    try {
      const { kategori_id, min_luas, max_luas, harga, lokasi } = filter;
      const response = await axios.get("http://localhost:3000/property", {
        params: {
          kategori_id,
          min_luas,
          max_luas,
          harga,
          lokasi,
        },
      });
      console.log(response.data);
      setProperty(response.data);
    } catch (error) {
      console.error("Error fetching data: ", error);
    }
  };

  useEffect(() => {
    getProperty();
  }, []);

  const handleFilterChange = (e) => {
    setFilter({
      ...filter,
      [e.target.name]: e.target.value,
    });
  };

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    getProperty();
  };

  return (
    <div className="property-page">
      <div className="property min-vh-100">
        <Container>
          <Row>
            <Col>
              <h1 className="fw-bold text-center animate__animated animate__fadeInUp animate__delay-1s">
                All Property
              </h1>
              <p className="text-center animate__animated animate__fadeInUp animate__delay-1s">
                Lets find the best accommodation that suits your needs.
              </p>
              <Form onSubmit={handleFilterSubmit} className="mb-5">
                <Row className="">
                  <Col md={2}>
                    <Form.Group controlId="kategori_id">
                      <Form.Label>Kategori ID</Form.Label>
                      <Form.Control
                        type="text"
                        name="kategori_id"
                        value={filter.kategori_id}
                        onChange={handleFilterChange}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={2}>
                    <Form.Group controlId="min_luas">
                      <Form.Label>Min Luas</Form.Label>
                      <Form.Control
                        type="number"
                        name="min_luas"
                        value={filter.min_luas}
                        onChange={handleFilterChange}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={2}>
                    <Form.Group controlId="max_luas">
                      <Form.Label>Max Luas</Form.Label>
                      <Form.Control
                        type="number"
                        name="max_luas"
                        value={filter.max_luas}
                        onChange={handleFilterChange}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={2}>
                    <Form.Group controlId="harga">
                      <Form.Label>Harga</Form.Label>
                      <Form.Control
                        type="number"
                        name="harga"
                        value={filter.harga}
                        onChange={handleFilterChange}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={2}>
                    <Form.Group controlId="lokasi">
                      <Form.Label>Lokasi</Form.Label>
                      <Form.Control
                        type="text"
                        name="lokasi"
                        value={filter.lokasi}
                        onChange={handleFilterChange}
                      />
                    </Form.Group>
                  </Col>
                  <Col className="d-flex align-items-end">
                    <Button type="submit" variant="primary">
                      Filter
                    </Button>
                  </Col>
                </Row>
              </Form>
            </Col>
          </Row>
          <Row className="mb-5">
            {Property.map((property) => {
              return (
                <Col
                  key={property.id}
                  className="shadow rounded"
                  data-aos="fade-up"
                  data-aos-duration="1000"
                  data-aos-delay="600"
                >
                  <img
                    src={property.gambar1}
                    alt="unsplash.com"
                    className="w-100 mb-3 rounded-top"
                  />
                  <div className="star mb-2 px-3">
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                  </div>
                  <h5 className="mb-3 px-3">{property.nama_product}</h5>
                  <div className="ket d-flex justify-content-between align-items-center px-3 pb-3">
                    <p className="m-0 text-primary fw-bold">
                      Rp. {numberWithCommas(property.harga)}/Bulan
                    </p>
                    <button
                      className="btn btn1 rounded-1"
                      onClick={() => navigate(`/detail/${property.product_id}`)}
                    >
                      Detail
                    </button>
                  </div>
                </Col>
              );
            })}
          </Row>
        </Container>
      </div>
    </div>
  );
};

export default PropertyPage;
