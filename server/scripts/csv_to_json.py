# convert csv file to json
def csv_to_json(csv_file_path, json_file_path):
    import csv
    import json

    # create a dictionary to hold the data
    data = {}

    # open the csv file and read the data
    with open(csv_file_path, 'r') as csv_file:
        csv_reader = csv.DictReader(csv_file)
        for row in csv_reader:
            # use the first column as the key and the rest of the columns as the value
            key = row[csv_reader.fieldnames[0]]
            value = {field: row[field] for field in csv_reader.fieldnames[1:]}
            data[key] = value

    # write the data to a json file
    with open(json_file_path, 'w') as json_file:
        json.dump(data, json_file, indent=4)


def main():
    import argparse

    # create the argument parser
    parser = argparse.ArgumentParser(description='Convert CSV to JSON')
    parser.add_argument('csv_file_path', type=str, help='Path to the input CSV file')
    parser.add_argument('json_file_path', type=str, help='Path to the output JSON file')

    # parse the arguments
    args = parser.parse_args()

    # convert the csv file to json
    csv_to_json(args.csv_file_path, args.json_file_path)

if __name__ == '__main__':
    main()