import { useEffect } from 'react';

const Inputmask = () => {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = '/js/components/form-inputmask.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div className="card">
      <div className="card-header border-bottom border-dashed">
        <h4 className="card-title mb-0"> Form Inputmask</h4>
      </div>
      <div className="card-body">
        <p className="text-muted">A Java-Script Plugin to make masks on form fields and HTML elements.</p>

        <div className="row">
          <div className="col-md-6">
            <form action="#">
              <div className="mb-3">
                <label className="form-label">Date</label>
                <input type="text" className="form-control" data-toggle="input-mask"
                  data-mask-format="00/00/0000" />
                <span className="fs-13 text-muted">e.g "DD/MM/YYYY"</span>
                <p className="mt-1">Add attribute
                  <code>data-toggle="input-mask" data-mask-format="00/00/0000"</code>
                </p>
              </div>
              <div className="mb-3">
                <label className="form-label">Hour</label>
                <input type="text" className="form-control" data-toggle="input-mask"
                  data-mask-format="00:00:00" />
                <span className="fs-13 text-muted">e.g "HH:MM:SS"</span>
                <p className="mt-1">Add attribute
                  <code>data-toggle="input-mask" data-mask-format="00:00:00"</code>
                </p>
              </div>
              <div className="mb-3">
                <label className="form-label">Date & Hour</label>
                <input type="text" className="form-control" data-toggle="input-mask"
                  data-mask-format="00/00/0000 00:00:00" />
                <span className="fs-13 text-muted">e.g "DD/MM/YYYY HH:MM:SS"</span>
                <p className="mt-1">Add attribute
                  <code>data-toggle="input-mask" data-mask-format="00/00/0000 00:00:00"</code>
                </p>
              </div>
              <div className="mb-3">
                <label className="form-label">ZIP Code</label>
                <input type="text" className="form-control" data-toggle="input-mask"
                  data-mask-format="00000-000" />
                <span className="fs-13 text-muted">e.g "xxxxx-xxx"</span>
                <p className="mt-1">Add attribute
                  <code>data-toggle="input-mask" data-mask-format="00000-000"</code>
                </p>
              </div>
              <div className="mb-3">
                <label className="form-label">Crazy Zip Code</label>
                <input type="text" className="form-control" data-toggle="input-mask"
                  data-mask-format="0-00-00-00" />
                <span className="fs-13 text-muted">e.g "x-xx-xx-xx"</span>
                <p className="mt-1">Add attribute
                  <code>data-toggle="input-mask" data-mask-format="0-00-00-00"</code>
                </p>
              </div>
              <div className="mb-3">
                <label className="form-label">Money</label>
                <input type="text" className="form-control" data-toggle="input-mask"
                  data-mask-format="000.000.000.000.000,00" data-reverse="true" />
                <span className="fs-13 text-muted">e.g "Your money"</span>
                <p className="mt-1">Add attribute
                  <code>data-mask-format="000.000.000.000.000,00" data-reverse="true"</code>
                </p>
              </div>
              <div className="mb-3">
                <label className="form-label">Money 2</label>
                <input type="text" className="form-control" data-toggle="input-mask"
                  data-mask-format="#.##0,00" data-reverse="true" />
                <span className="fs-13 text-muted">e.g "#.##0,00"</span>
                <p className="mt-1">Add attribute
                  <code>data-toggle="input-mask" data-mask-format="#.##0,00" data-reverse="true"</code>
                </p>
              </div>

            </form>
          </div>

          <div className="col-md-6">
            <form action="#">
              <div className="mb-3">
                <label className="form-label">Telephone</label>
                <input type="text" className="form-control" data-toggle="input-mask"
                  data-mask-format="0000-0000" />
                <span className="fs-13 text-muted">e.g "xxxx-xxxx"</span>
                <p className="mt-1">Add attribute
                  <code>data-toggle="input-mask" data-mask-format="0000-0000"</code>
                </p>
              </div>
              <div className="mb-3">
                <label className="form-label">Telephone with Code Area</label>
                <input type="text" className="form-control" data-toggle="input-mask"
                  data-mask-format="(00) 0000-0000" />
                <span className="fs-13 text-muted">e.g "(xx) xxxx-xxxx"</span>
                <p className="mt-1">Add attribute
                  <code>data-toggle="input-mask" data-mask-format="(00) 0000-0000"</code>
                </p>
              </div>
              <div className="mb-3">
                <label className="form-label">US Telephone</label>
                <input type="text" className="form-control" data-toggle="input-mask"
                  data-mask-format="(000) 000-0000" />
                <span className="fs-13 text-muted">e.g "(xxx) xxx-xxxx"</span>
                <p className="mt-1">Add attribute
                  <code>data-toggle="input-mask" data-mask-format="(000) 000-0000"</code>
                </p>
              </div>
              <div className="mb-3">
                <label className="form-label">São Paulo Celphones</label>
                <input type="text" className="form-control" data-toggle="input-mask"
                  data-mask-format="(00) 00000-0000" />
                <span className="fs-13 text-muted">e.g "(xx) xxxxx-xxxx"</span>
                <p className="mt-1">Add attribute
                  <code>data-toggle="input-mask" data-mask-format="(00) 00000-0000"</code>
                </p>
              </div>
              <div className="mb-3">
                <label className="form-label">CPF</label>
                <input type="text" className="form-control" data-toggle="input-mask"
                  data-mask-format="000.000.000-00" data-reverse="true" />
                <span className="fs-13 text-muted">e.g "xxx.xxx.xxxx-xx"</span>
                <p className="mt-1">Add attribute
                  <code>data-mask-format="000.000.000-00" data-reverse="true"</code>
                </p>
              </div>
              <div className="mb-3">
                <label className="form-label">CNPJ</label>
                <input type="text" className="form-control" data-toggle="input-mask"
                  data-mask-format="00.000.000/0000-00" data-reverse="true" />
                <span className="fs-13 text-muted">e.g "xx.xxx.xxx/xxxx-xx"</span>
                <p className="mt-1">Add attribute
                  <code>data-toggle="input-mask" data-mask-format="00.000.000/0000-00" data-reverse="true"</code>
                </p>
              </div>
              <div className="mb-3">
                <label className="form-label">IP Address</label>
                <input type="text" className="form-control" data-toggle="input-mask"
                  data-mask-format="099.099.099.099" data-reverse="true" />
                <span className="fs-13 text-muted">e.g "xxx.xxx.xxx.xxx"</span>
                <p className="mt-1">Add attribute
                  <code>data-toggle="input-mask" data-mask-format="099.099.099.099" data-reverse="true"</code>
                </p>
              </div>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Inputmask;
