from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route('/info', methods=['GET'])
def get_info():
    # Get query parameters
    key = request.args.get('key')
    type = request.args.get('type')
    term = request.args.get('term')

    # Process the request and return a response (can be customized)
    if key and type and term:
        return jsonify({
            'message': f'You requested information for key={key}, type={type}, term={term}',
            'status': 'success'
        })
    else:
        return jsonify({
            'message': 'Missing required parameters: key, type, and term.',
            'status': 'error'
        }), 400

if __name__ == '__main__':
    app.run(debug=True, port=5000)
